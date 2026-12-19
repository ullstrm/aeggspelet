# Äggspelet som iPad-app

En tunn app som visar spelet från https://ullstrm.github.io/aeggspelet/ i en webbvy.
Skillnaden mot hemskärmsappen är att uppläsningen går via iPadens egen talsyntes,
så att **Alva (Premium)** kan användas. Spelet uppdateras fortfarande från GitHub Pages,
appen behöver bara byggas om när själva appen ändras (eller när signeringen går ut).

## Bygga och installera

1. Ladda ner rösten på iPaden: Inställningar › Hjälpmedel › Uppläst innehåll › Röster › Svenska › Alva (Premium).
2. Öppna `ios/Aggspelet.xcodeproj` i Xcode (15 eller senare).
3. Signering: kopiera `Config/Signing.example.xcconfig` till `Config/Signing.local.xcconfig`
   och fyll i team (och ev. wildcard-profil). Filen ignoreras av git. Alternativt väljer du
   team under *Signing & Capabilities* i Xcode, men committa då inte den ändringen.
4. Koppla in iPaden, välj den som mål och tryck Kör.

## Flytta framstegen

Appen har ett eget lager, skilt från Safari och hemskärmsappen. Flytta framstegen en gång:
i den gamla versionen, kugghjulet › Kopiera kod. I appen, kugghjulet › Läs in kod.

## Framsteg som filer

Appen sparar framsteg och statistik som `framsteg.json` och dagliga kopior i mappen
`Säkerhetskopior` (max 60). De syns i Filer-appen under *På min iPad › Äggspelet* och ingår
i iPadens vanliga säkerhetskopia. Om webbvyns lagring är tom vid start läses `framsteg.json` tillbaka.

## Bra att veta

- Med gratis Apple-ID slutar bygget fungera efter 7 dagar; bygg om från Xcode (framstegen ligger kvar).
- Appen behöver internet när den startar.
- Spelet ser att det körs i appen (`window.__aggNative`) och skickar uppläsningen till appen
  via `window.webkit.messageHandlers.tts`. I Safari används webbens talsyntes som vanligt.
- Inget om certifikat, profiler eller team får committas.
