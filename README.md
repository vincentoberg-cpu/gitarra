# Gitarra

En mobilanpassad gitarrapp på svenska. Den kör helt i webbläsaren utan konto, betalda API:er eller externa bibliotek. Progress sparas i `localStorage`.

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

## Innehåll

- Ackordlektioner med interaktiva greppdiagram och lokal XP-/svitprogress.
- Låtbibliotek med ackord och traditionella låttexter.
- Mikrofonbaserad tonidentifiering och metronom som använder Web Audio API.
