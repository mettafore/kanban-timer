# Kanban Timer

A quiet, free pomodoro timer that counts the kanbans (focus blocks) you finish. No account, no subscription, no upsell. Download it for Mac, Windows or Linux, or install it from the browser on any device, including iPhone and Android.

**Use it:** https://mettafore.github.io/kanban-timer/

![Kanban Timer](screenshot.png)

## What it does

- **Focus, Break and Long break**, 25 / 5 / 15 minutes by default.
- **Set the time by dragging the dial's outer ring**, like a kitchen timer (a full turn is 60 minutes). Or use − and + inside the dial, or the ↑ ↓ keys.
- **Counts your kanbans**: today's total against a daily goal, plus a 14-day history and all-time totals under *History & settings*.
- **Long break after every 4 kanbans** (adjustable), with dots showing how far you are.
- **Seven accents**: Gold, Rose gold, Silver, Jade, Lapis, Garnet and Amethyst.
- **Undo** if you switch modes or reset by mistake.
- Optional chime and auto-start of the next timer.
- Once installed: works offline, notifies you when a timer ends, and shows today's count on the app icon (where supported).

Your counts and settings are saved on your device only. Nothing is sent anywhere.

## Download the desktop app

**[Download the latest version](https://github.com/mettafore/kanban-timer/releases/latest)**

| System | File |
| --- | --- |
| Mac (Apple Silicon and Intel) | `Kanban-Timer-…-mac.dmg`: open it and drag Kanban Timer to Applications |
| Windows | `Kanban-Timer-…-windows-setup.exe` |
| Linux | `.AppImage` (any distro) or `.deb` (Ubuntu, Debian) |

The desktop app adds a **menu bar countdown** on Mac (on Windows and Linux the time shows in the tray tooltip, the window title and a taskbar progress bar), native notifications, today's count on the Dock icon, open at login (Mac and Windows), and it keeps running in the menu bar or tray when you close the window.

### First launch

These builds aren't signed with a paid Apple or Microsoft certificate, so your system warns you once:

- **Mac:** double-click shows "Apple could not verify…". Click **Done**, then open **System Settings → Privacy & Security**, scroll down and click **Open Anyway** next to Kanban Timer. (On macOS 14 and earlier you can instead right-click the app → **Open** → **Open**.) After that it opens normally.
- **Windows:** "Windows protected your PC" → **More info** → **Run anyway**.
- **Linux (AppImage):** right-click the file → Properties → allow running as a program, or run `chmod +x Kanban-Timer-*.AppImage`. Then double-click it.

## Or install it from the browser

| Where | How |
| --- | --- |
| Chrome or Edge (Mac, Windows, Linux, ChromeOS) | Click **Install app** at the top right of the timer, or the install icon in the address bar |
| Safari on Mac | **File → Add to Dock** |
| iPhone / iPad (Safari) | **Share → Add to Home Screen** |
| Android (Chrome) | **⋮ → Install app** |

Press play once and allow notifications to get an alert when each kanban or break ends.

## Keyboard

| Key | Action |
| --- | --- |
| Space | Start / pause |
| ↑ ↓ | Change length |
| 1 2 3 | Focus / Break / Long break |
| R | Reset |
| S | Skip |
| Z | Undo |

## Run it yourself

Download `index.html` and open it in any browser. To edit, change `timer.html` and run `./build.sh` to regenerate `index.html`.

To run or build the desktop app: `cd desktop && npm install && npm start` (or `npm run dist:mac`, `dist:win`, `dist:linux`). GitHub Actions builds all three whenever the app changes; bump `version` in `desktop/package.json` to publish a new Release.

## License

MIT
