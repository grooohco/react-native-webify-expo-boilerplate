# @groooh/react-native-webify — Expo Starter Boilerplate

A clean, minimal **Expo (`^58.1.4`) + React Native (`0.89.1`) + React Web (Vite)** starter configured with a single-source-of-truth theme:

- **Font:** `Parkinsans`
- **Primary Color:** `#e3ff00`
- **Border Radius:** `0` across all tokens

## Setup

```bash
npm install
npm --prefix web install
```

### Run on Mobile (Expo)
```bash
npm start
```
To load **Parkinsans** natively, drop `Parkinsans-Regular.ttf` into `assets/fonts/` and uncomment the `useFonts` entry in `App.tsx`.

### Compile & Run on Web (0 KB Webify Runtime)
```bash
npm run web:dev
```
This runs `npx webify build -i ./src/components -o ./web/src/generated` and starts Vite on `http://localhost:5173`.
