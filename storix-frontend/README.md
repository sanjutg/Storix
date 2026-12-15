# Storix -- Frontend

Storix is a mobile application for smart agricultural storage. This
repository currently contains the **Expo / React Native frontend**. The
backend and Firebase integration are planned as the next development
phase.

## 1. Project structure

The project is organized as a small monorepo:

``` text
C:\storix
├── storix-frontend   # Expo / React Native application
└── storix-backend    # Node.js / Express backend (to be initialized)
```

Run frontend commands from `C:\storix\storix-frontend`, where
`package.json`, `app.json`, and `eas.json` are located.

## 2. Technology stack

-   React Native
-   Expo and Expo Router
-   JavaScript / JSX
-   React Native StyleSheet and shared design constants
-   Firebase Authentication (planned)
-   Node.js + Express backend (planned)
-   MySQL database (planned)

## 3. Prerequisites

Install these tools:

1.  **Node.js LTS** -- https://nodejs.org/
2.  **Git** -- https://git-scm.com/
3.  **Visual Studio Code** -- https://code.visualstudio.com/
4.  **Expo account** -- https://expo.dev/
5.  **Android phone** with Developer options and Wireless debugging
    enabled, or an Android emulator.

For EAS cloud builds and normal Expo development on a physical phone,
you do not need the full Android SDK installed locally. The Android SDK
is required if you want to run local native Android commands such as
`npx expo run:android`.

## 4. Clone and install the frontend

Open PowerShell:

``` powershell
cd C:\storix
git clone <YOUR_GITHUB_REPOSITORY_URL> storix-frontend
cd .\storix-frontend
npm install
```

If you already have the repository folder, simply open it and run
`npm install` from `storix-frontend`.

Install the Expo development client if it is not already listed in
`package.json`:

``` powershell
npx expo install expo-dev-client
```

## 5. Android SDK and ADB setup (Windows)

### Option A -- Recommended: install Android Studio

1.  Download Android Studio: https://developer.android.com/studio
2.  Install Android Studio and open it once.
3.  In **More Actions → SDK Manager** (or **Tools → SDK Manager**),
    install:
    -   Android SDK Platform
    -   Android SDK Build-Tools
    -   Android SDK Platform-Tools
    -   Android SDK Command-line Tools (latest)
4.  Note the **Android SDK Location** shown in SDK Manager. The usual
    Windows location is:

``` text
C:\Users\<YOUR_WINDOWS_USER>\AppData\Local\Android\Sdk
```

5.  Open Windows **Environment Variables**.
6.  Create a user variable:
    -   Variable name: `ANDROID_HOME`
    -   Variable value: your actual Android SDK location, for example
        `%LOCALAPPDATA%\Android\Sdk`
7.  Add these entries to your user `Path` (adjust if your SDK is in a
    different location):

``` text
%ANDROID_HOME%\platform-tools
%ANDROID_HOME%\emulator
%ANDROID_HOME%\cmdline-tools\latest\bin
```

8.  Save the changes and close all open terminals. Open a new PowerShell
    window.

Check the setup:

``` powershell
echo $env:ANDROID_HOME
adb version
adb devices
```

If `adb` is still not recognized, check that `platform-tools` exists
inside the SDK folder and that its path is in `Path`. A separate
`C:\Android\platform-tools` folder only provides ADB; it is not the
complete Android SDK that Expo needs for local native builds.

### Option B -- EAS cloud builds

If you only need to create an Android development APK, EAS can build it
on Expo's servers. You can use this route without configuring the full
Android SDK locally:

``` powershell
npm install -g eas-cli
eas login
eas build --platform android --profile development
```

The project has already been linked to an EAS project. Keep the existing
`extra.eas.projectId` and `owner` values in `app.json`; do not run
project initialization to create a second EAS project.

## 6. Connect an Android phone with ADB (optional)

On the phone:

1.  Enable Developer options.
2.  Open **Developer options → Wireless debugging**.
3.  Connect the phone and computer to the same Wi-Fi network.
4.  Use the phone's **Pair device with pairing code** screen.

In PowerShell, use the IP address and pairing port shown on the phone:

``` powershell
adb pair <PHONE_IP>:<PAIRING_PORT>
```

Enter the pairing code when prompted. Then connect using the IP address
and the separate connection port shown on the main Wireless debugging
screen:

``` powershell
adb connect <PHONE_IP>:<DEBUG_PORT>
adb devices
```

The phone should appear with the status `device`. Wireless debugging
ports can change, so use the current values shown on the phone.

## 7. Start the Expo development server

Always run these commands from the frontend folder:

``` powershell
cd C:\storix\storix-frontend
npx expo start --dev-client --lan
```

Keep this terminal running while testing the app. Open the installed
**Storix development build** on the phone and connect it to the
development server. The phone and computer must be on the same reachable
network.

Useful alternatives:

``` powershell
# Clear Metro's cache and start again
npx expo start --clear --dev-client --lan

# Show Expo CLI options
npx expo start --help
```

If the phone cannot reach the server over LAN, check that both devices
are on the same Wi-Fi and that Windows Firewall allows Node.js / Expo
through the private network. A VPN or guest Wi-Fi network may block
device-to-device connections.

## 8. Create or install an Android development build

A development build is a special app containing the native runtime and
development launcher. It loads the JavaScript bundle from Metro while
you develop.

Build an APK with EAS:

``` powershell
eas build --platform android --profile development
```

When EAS asks whether to generate a new Android Keystore, choose `Y` for
the first build if this is a new Storix signing identity. Keep the
signing credentials safe and use the same identity for future updates.

After the cloud build finishes:

1.  Open the build page or build link provided by EAS.
2.  Download and install the APK on the Android phone.
3.  Start Metro using the command in section 7.
4.  Open the development build and connect it to Metro.

You normally only need another development build when native
dependencies or native app configuration change. JavaScript and JSX
changes can usually be tested by refreshing the running development app.

## 9. Local native Android build (requires full Android SDK)

Once Android Studio, the SDK, and ADB are correctly configured, you can
generate and run the native Android project locally:

``` powershell
npx expo prebuild
npx expo run:android
```

`expo run:android` requires the full Android development toolchain. If
you are using an EAS development APK and Metro, use section 7 instead.

## 10. Helpful development commands

``` powershell
# Install dependencies after cloning or pulling package changes
npm install

# Check Expo project health
npx expo-doctor

# Start the development client over LAN
npx expo start --dev-client --lan

# Start with a clean Metro cache
npx expo start --clear --dev-client --lan

# Create an Android development build in the cloud
eas build --platform android --profile development

# List recent EAS builds
eas build:list --platform android --limit 5
```

## 11. GitHub backup

From the repository root, initialize Git if it has not already been
initialized:

``` powershell
cd C:\storix
git init
git add .
git commit -m "Initialize Storix frontend"
git branch -M main
git remote add origin <YOUR_GITHUB_REPOSITORY_URL>
git push -u origin main
```

If Git is already initialized or a remote already exists, do not repeat
`git init` or `git remote add`. Check the current setup first:

``` powershell
git status
git remote -v
```

Before pushing, make sure secrets and local-only files are not
committed. Do not commit Firebase service-account JSON files, private
keys, passwords, or real secret values in `.env` files. Keep `.env`
ignored by Git and commit a safe `.env.example` containing placeholder
names only. Review `.gitignore` before the first push.

## 12. Troubleshooting

### `Failed to resolve the Android SDK path`

Expo cannot find the full Android SDK. Install it through Android Studio
and set `ANDROID_HOME` to the SDK location. This is only required for
local native builds; EAS cloud builds do not require the local SDK.

### `'adb' is not recognized`

Add the SDK's `platform-tools` folder to Windows `Path`, open a new
terminal, and run `adb version`.

### `Unable to load script` / Metro connection error

The development build cannot reach Metro. Start the server:

``` powershell
npx expo start --dev-client --lan
```

Check that Metro is running, the phone and PC are on the same Wi-Fi, and
the app is using the current development server URL.

### Expo or Metro behaves unexpectedly

Stop the server with `Ctrl + C`, then restart with a clean cache:

``` powershell
npx expo start --clear --dev-client --lan
```

## 13. Current project status

-   [x] Expo frontend initialized
-   [x] Expo Router configured
-   [x] Theme and language contexts added
-   [x] Shared design constants added
-   [x] Storix welcome screen created
-   [x] EAS project linked
-   [x] Android development build installed and launched
-   [ ] Login and authentication flow
-   [ ] Firebase project and Authentication integration
-   [ ] Node.js / Express backend
-   [ ] MySQL database and API integration

------------------------------------------------------------------------

**Project note:** Keep frontend commands inside `storix-frontend`. The
backend will have its own `package.json`, dependencies, environment
variables, and README once backend development begins.

Storix Technology Stack

Confirmed

Layer	Technology
Frontend	React Native + Expo
Navigation	Expo Router
Language	JavaScript / JSX
Backend	Node.js + Express
API	REST
Database	MySQL
Authentication	Firebase Authentication
Google Sign-in	Firebase + Google Sign-In
Build	EAS Build
