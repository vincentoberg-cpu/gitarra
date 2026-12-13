# Gitarra

En mobilanpassad gitarrapp på svenska. Appen körs i webbläsaren och kräver inga betalda API:er. Google-inloggning är valfri; övningsprogress sparas lokalt i `localStorage` och synkroniseras inte till kontot.

## Kör lokalt

Från projektmappen:

```sh
python3 -m http.server 8000
```

Öppna `http://localhost:8000`. Mikrofonåtkomst fungerar på `localhost` och på webbplatser som levereras över HTTPS.

## Installera på iPhone

Publicera med GitHub Pages genom att välja **Settings → Pages → Deploy from a branch → main → /(root) → Save**. Webbplatsen finns därefter på `https://vincentoberg-cpu.github.io/gitarra/`.

Öppna länken i Safari och välj **Dela → Lägg till på hemskärmen**. Appen använder webbmanifest och service worker för att kunna installeras och öppnas offline efter första laddningen. Tillåt mikrofonåtkomst i Safari när du använder stämapparaten.

För mikrofonåtkomst lokalt, öppna appen med `http://localhost:8000` eller använd webbplatsen via HTTPS.

## Google-inloggning

Inloggningen använder projektets befintliga Firebase-konfiguration och Firebase Authentication med Google som leverantör. Den ingår i Firebase kostnadsfria Spark-plan och kräver ingen separat OAuth-server.

1. Öppna **Firebase Console → Authentication → Sign-in method** och aktivera **Google**.
2. Under **Authentication → Settings → Authorized domains**, kontrollera att `localhost` och `vincentoberg-cpu.github.io` finns med.
3. Publicera webbplatsen via HTTPS. På datorn öppnas Google i ett popup-fönster; på mobil används en omdirigering.
4. Öppna profilsidan och välj **Fortsätt med Google**. Inloggning kopplar Google-profilen till appen, men sparar inte progress i molnet.

## Innehåll

- Ackordlektioner med interaktiva greppdiagram och lokal XP-/svitprogress.
- Låtbibliotek med ackord och traditionella låttexter.
- Mikrofonbaserad tonidentifiering och metronom som använder Web Audio API.
