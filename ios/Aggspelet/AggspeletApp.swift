import SwiftUI
import AVFoundation

// Äggspelet som iPad-app: visar webbspelet i en webbvy och låter iPadens egen
// uppläsning (som kan använda Alva Premium) läsa upp texten. Spelet uppdateras
// fortfarande från GitHub Pages, så appen behöver inte byggas om vid ändringar.
@main
struct AggspeletApp: App {
    @Environment(\.scenePhase) private var phase
    init() {
        // spela ljud även när ljudlöst-läget är på
        try? AVAudioSession.sharedInstance().setCategory(.playback, mode: .spokenAudio, options: [.duckOthers])
        try? AVAudioSession.sharedInstance().setActive(true)
    }
    var body: some Scene {
        WindowGroup {
            GameView()
                .ignoresSafeArea()
                .statusBarHidden(true)
                .persistentSystemOverlays(.hidden)
                .background(Color(red: 0.85, green: 0.95, blue: 1.0))
        }
        // när skärmen har varit släckt släpper iPad ljudet: slå på det igen när appen kommer tillbaka,
        // så att musiken och uppläsningen hörs (webbspelet startar om musiken själv)
        .onChange(of: phase) { p in
            if p == .active { try? AVAudioSession.sharedInstance().setActive(true) }
        }
    }
}
