import SwiftUI
import WebKit
import AVFoundation

let gameURL = URL(string: "https://ullstrm.github.io/aeggspelet/")!

struct GameView: UIViewRepresentable {
    func makeCoordinator() -> Bridge { Bridge() }

    func makeUIView(context: Context) -> WKWebView {
        let bridge = context.coordinator
        let cfg = WKWebViewConfiguration()
        cfg.allowsInlineMediaPlayback = true
        cfg.mediaTypesRequiringUserActionForPlayback = []
        cfg.websiteDataStore = .default() // localStorage (framstegen) sparas mellan starter
        let ucc = WKUserContentController()
        // talar om för spelet att det körs i appen och vilken röst som används
        let saved = bridge.store.load().map(jsString) ?? "null"
        let info = "window.__aggNative={voice:\(jsString(bridge.speech.voiceLabel)),saved:\(saved),files:\(jsString(bridge.store.status()))};"
        ucc.addUserScript(WKUserScript(source: info, injectionTime: .atDocumentStart, forMainFrameOnly: true))
        ucc.add(bridge, name: "tts")
        ucc.add(bridge, name: "store")
        cfg.userContentController = ucc

        let web = WKWebView(frame: .zero, configuration: cfg)
        web.isOpaque = false
        web.backgroundColor = UIColor(red: 0.85, green: 0.95, blue: 1.0, alpha: 1)
        web.scrollView.bounces = false
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.allowsBackForwardNavigationGestures = false
        web.navigationDelegate = bridge
        web.isInspectable = true // felsökning via Safari på Mac
        bridge.web = web
        bridge.speech.web = web
        web.load(URLRequest(url: gameURL))
        return web
    }

    func updateUIView(_ uiView: WKWebView, context: Context) {}
}

func jsString(_ s: String) -> String {
    let data = try? JSONSerialization.data(withJSONObject: [s])
    let arr = data.flatMap { String(data: $0, encoding: .utf8) } ?? "[\"\"]"
    return String(arr.dropFirst().dropLast())
}

final class Bridge: NSObject, WKScriptMessageHandler, WKNavigationDelegate {
    let speech = Speech()
    let store = Store()
    weak var web: WKWebView?

    // meddelanden från spelet: {cmd:'speak', id, text, rate, pitch} eller {cmd:'stop'}
    func userContentController(_ ucc: WKUserContentController, didReceive message: WKScriptMessage) {
        guard let b = message.body as? [String: Any], let cmd = b["cmd"] as? String else { return }
        switch cmd {
        case "speak":
            let id = (b["id"] as? NSNumber)?.intValue ?? 0
            let text = b["text"] as? String ?? ""
            let rate = (b["rate"] as? NSNumber)?.doubleValue ?? 1
            let pitch = (b["pitch"] as? NSNumber)?.doubleValue ?? 1
            speech.say(text, id: id, rate: rate, pitch: pitch)
        case "stop":
            speech.stop()
        case "save":
            if let d = b["data"] as? String { store.save(d) }
        case "backup":
            if let d = b["data"] as? String { store.backup(d, why: b["why"] as? String ?? "") }
        default: break
        }
    }

    // utan internet: visa en enkel sida med en knapp för att försöka igen
    func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) {
        let html = """
        <html><head><meta name="viewport" content="width=device-width,initial-scale=1"></head>
        <body style="font:24px -apple-system;text-align:center;padding-top:30vh;background:#d8f3ff;color:#1d2340">
        <p>Äggspelet behöver internet för att starta.</p>
        <p><a href="\(gameURL.absoluteString)" style="display:inline-block;padding:14px 28px;background:#2b59ff;color:#fff;border-radius:999px;text-decoration:none">Försök igen</a></p>
        </body></html>
        """
        webView.loadHTMLString(html, baseURL: nil)
    }
}

final class Speech: NSObject, AVSpeechSynthesizerDelegate, @unchecked Sendable {
    private let synth = AVSpeechSynthesizer()
    private var ids: [ObjectIdentifier: Int] = [:]
    weak var web: WKWebView?
    let voice: AVSpeechSynthesisVoice?

    override init() {
        // bästa svenska rösten: Alva i högsta kvalitet (Premium > Förbättrad > Standard)
        let sv = AVSpeechSynthesisVoice.speechVoices().filter { $0.language.hasPrefix("sv") }
        func score(_ v: AVSpeechSynthesisVoice) -> Int {
            var q = 0
            if v.quality == .premium { q = 3 }
            else if v.quality == .enhanced { q = 2 }
            else { q = 1 }
            return q * 10 + (v.name.lowercased().contains("alva") ? 1 : 0)
        }
        voice = sv.max { score($0) < score($1) } ?? AVSpeechSynthesisVoice(language: "sv-SE")
        super.init()
        synth.delegate = self
    }

    var voiceLabel: String {
        guard let v = voice else { return "ingen svensk röst" }
        var q = "Standard"
        if v.quality == .premium { q = "Premium" }
        else if v.quality == .enhanced { q = "Förbättrad" }
        return "\(v.name) (\(q))"
    }

    func say(_ text: String, id: Int, rate: Double, pitch: Double) {
        let u = AVSpeechUtterance(string: text)
        u.voice = voice
        // webbens hastighet 1 motsvarar ungefär iPadens normala hastighet
        let r = Float(rate) * AVSpeechUtteranceDefaultSpeechRate
        u.rate = min(max(r, AVSpeechUtteranceMinimumSpeechRate), AVSpeechUtteranceMaximumSpeechRate)
        u.pitchMultiplier = Float(min(max(pitch, 0.5), 2.0))
        ids[ObjectIdentifier(u)] = id
        synth.speak(u)
    }

    func stop() { synth.stopSpeaking(at: .immediate) }

    private func done(_ u: AVSpeechUtterance) {
        let key = ObjectIdentifier(u)
        DispatchQueue.main.async {
            guard let id = self.ids.removeValue(forKey: key) else { return }
            self.web?.evaluateJavaScript("window.__ttsDone&&window.__ttsDone(\(id))")
        }
    }
    func speechSynthesizer(_ s: AVSpeechSynthesizer, didFinish u: AVSpeechUtterance) { done(u) }
    func speechSynthesizer(_ s: AVSpeechSynthesizer, didCancel u: AVSpeechUtterance) { done(u) }
}

// Framsteg och statistik som filer i appens Dokument-mapp. Mappen syns i Filer-appen
// (På min iPad › Äggspelet) och ingår i iPadens vanliga säkerhetskopia (iCloud/dator).
final class Store {
    private let fm = FileManager.default
    private let dir: URL
    private var stateURL: URL { dir.appendingPathComponent("framsteg.json") }
    private var backupDir: URL { dir.appendingPathComponent("Säkerhetskopior", isDirectory: true) }
    private let q = DispatchQueue(label: "aggspelet.store")

    init() {
        dir = fm.urls(for: .documentDirectory, in: .userDomainMask)[0]
        try? fm.createDirectory(at: backupDir, withIntermediateDirectories: true)
    }

    // kort status som visas under kugghjulet: när framsteg.json senast sparades och antal kopior
    func status() -> String {
        let f = DateFormatter(); f.locale = Locale(identifier: "sv_SE"); f.dateFormat = "d MMM HH:mm"
        let mod = (try? fm.attributesOfItem(atPath: stateURL.path)[.modificationDate] as? Date).map { f.string(from: $0) } ?? "aldrig"
        let n = (try? fm.contentsOfDirectory(atPath: backupDir.path).filter { $0.hasSuffix(".json") }.count) ?? 0
        return "framsteg.json senast sparad: \(mod) · \(n) säkerhetskopior · \(dir.path)"
    }

    func load() -> String? {
        guard let d = try? Data(contentsOf: stateURL) else { return nil }
        return String(data: d, encoding: .utf8)
    }

    func save(_ json: String) {
        q.async { try? Data(json.utf8).write(to: self.stateURL, options: .atomic) }
    }

    func backup(_ json: String, why: String) {
        q.async {
            let f = DateFormatter()
            f.locale = Locale(identifier: "sv_SE")
            f.dateFormat = "yyyy-MM-dd_HHmm"
            let safe = why.filter { $0.isLetter }
            let url = self.backupDir.appendingPathComponent("\(f.string(from: Date()))_\(safe).json")
            try? Data(json.utf8).write(to: url, options: .atomic)
            // behåll de 60 senaste
            if let all = try? self.fm.contentsOfDirectory(at: self.backupDir, includingPropertiesForKeys: nil)
                .filter({ $0.pathExtension == "json" })
                .sorted(by: { $0.lastPathComponent < $1.lastPathComponent }), all.count > 60 {
                for old in all.prefix(all.count - 60) { try? self.fm.removeItem(at: old) }
            }
        }
    }
}
