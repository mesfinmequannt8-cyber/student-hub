# Student Hub — የተማሪ ማዕከል (University of Gondar)
Android app + Windows desktop app + shared web app.

```
StudentHub\
  web\       <- THE app (index.html, js\langs.js, icons\). Edit here only.
  mobile\    <- Android project (Capacitor). Gets a copy of web\ automatically.
  desktop\   <- Windows project (Electron). Gets a copy of web\ automatically.
  scripts\   <- copy-web.js (copies web\ into mobile\ and desktop\)
```
Original, untouched copy of your file: keep your own `00-original-backup\` folder.

## 0. Install once (Windows)
1. Node.js LTS — https://nodejs.org (accept defaults). Check: open PowerShell, run `node -v`.
2. Android Studio — https://developer.android.com/studio (accept defaults; it includes the Java it needs).
3. VS Code — https://code.visualstudio.com (to edit files).
4. Put this folder at `C:\StudentHub\`.

## 1. Try the web app first
Double-click `C:\StudentHub\web\index.html`. Check the language list (top right) shows
English, አማርኛ, Afaan Oromoo, ትግርኛ, Soomaali.

## 2. Android app
Open PowerShell:
```
cd C:\StudentHub\mobile
npm install @capacitor/core @capacitor/cli @capacitor/android
npm install --save-dev @capacitor/assets
npm run copy-web
npx cap add android
npm run icons
npm run sync
npm run open
```
Android Studio opens. Wait for "Gradle sync" to finish (first time can take 10+ minutes).
- **Run on a phone:** enable Developer options + USB debugging, plug in, choose the phone at the top, press the green ▶.
- **Make an APK file:** menu Build > Build Bundle(s) / APK(s) > Build APK(s).
  File: `mobile\android\app\build\outputs\apk\debug\app-debug.apk`. Copy it to a phone and open it
  (allow "install unknown apps" when asked).
- **Release / Play Store:** Build > Generate Signed Bundle / APK. Create a keystore and
  BACK IT UP safely (lose it = you can never update the app). Never put it in Git or share it.

After any change in `web\`: `cd C:\StudentHub\mobile` then `npm run sync`, then run again.

## 3. Windows desktop app
```
cd C:\StudentHub\desktop
npm install --save-dev electron electron-builder
npm start
```
`npm start` opens the app in a window. To make the installer:
```
npm run dist
```
Result: `desktop\dist\Student Hub Setup 0.1.0.exe` — double-click to install.
- Windows may show "unknown publisher" (SmartScreen) because the installer is not code-signed. A code-signing
  certificate is bought later, before public release.
- If `npm run dist` fails with a "symbolic link" error: turn on Windows Developer Mode
  (Settings > For developers) or run PowerShell as Administrator, then retry.

## 4. Add another language
1. Open `web\js\langs.js` in VS Code. 2. Copy one language block (e.g. `so`), change the code
(e.g. `ar`), name, days, months, and translate each value (keep `{n}` `{y}` `{s}` unchanged).
3. Save, then run `npm run sync` (mobile) / `npm start` (desktop). Missing keys fall back to English.
Right-to-left languages (Arabic) need extra layout work — tell me first.

## 5. Known limits of this version (honest list)
- Data is stored ON EACH DEVICE only (browser storage). The phone, the PC and the website do NOT share
  data yet, and uninstalling the app or clearing data erases it. The shared secure server + database
  is Phases 3–5 of the plan. There is no export/backup button yet.
- Login is still the original local login (not server-secured). See the Phase 1 security assessment.
- Printing/PDF works on Windows and web; inside the Android app the Print button is hidden (planned).
- Oromo, Tigrinya and Somali texts were drafted by an AI and need native-speaker review.
- Fonts load from Google when online; offline, system fonts are used.
- Installer and APK here are unsigned test builds.
