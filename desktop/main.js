// Kanban Timer desktop app (macOS, Windows, Linux): a small native shell around the same timer page.
const { app, BrowserWindow, Tray, Menu, Notification, nativeImage, nativeTheme, ipcMain, shell } = require('electron');

const MAC = process.platform === 'darwin';
const WIN = process.platform === 'win32';
const path = require('path');

let win = null;
let tray = null;
let quitting = false;
let trayItems = [];

if (!app.requestSingleInstanceLock()) app.quit();

function createWindow() {
  win = new BrowserWindow({
    width: 460,
    height: 800,
    minWidth: 360,
    minHeight: 560,
    show: false,
    title: 'Kanban Timer',
    backgroundColor: '#080604',
    icon: MAC ? undefined : path.join(__dirname, 'build', 'icon.png'),
    autoHideMenuBar: true,
    ...(MAC ? { titleBarStyle: 'hiddenInset' } : {}),
    ...(WIN ? { titleBarStyle: 'hidden', titleBarOverlay: { color: '#080604', symbolColor: '#ede4d3', height: 36 } } : {}),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      sandbox: true,
      backgroundThrottling: false // keep the countdown exact while hidden
    }
  });
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
  win.once('ready-to-show', () => win.show());

  // Closing the window keeps the app in the menu bar; quit from the menu bar or with Cmd+Q.
  win.on('close', e => {
    if (!quitting && tray) { e.preventDefault(); win.hide(); }
  });

  // Open external links in the browser, never inside the app.
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://')) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (e, url) => {
    if (!url.startsWith('file://')) { e.preventDefault(); if (url.startsWith('https://')) shell.openExternal(url); }
  });
}

function showWindow() {
  if (!win) createWindow();
  win.show();
  win.focus();
}

function trayImage() {
  // macOS: monochrome template icon that follows the menu bar colour. Windows/Linux: a gold icon that reads on any taskbar.
  const img = nativeImage.createFromPath(path.join(__dirname, 'build', MAC ? 'trayTemplate.png' : 'tray.png'));
  if (MAC) img.setTemplateImage(true);
  return img;
}

function buildTrayMenu() {
  const items = trayItems.map((it, i) => it.type === 'separator'
    ? { type: 'separator' }
    : { label: String(it.label || ''), click: () => win && win.webContents.send('tray-click', i) });
  items.push({ type: 'separator' }, { label: 'Quit Kanban Timer', accelerator: 'Command+Q', click: () => { quitting = true; app.quit(); } });
  return Menu.buildFromTemplate(items);
}

ipcMain.handle('tray:set', (_e, opts) => {
  opts = opts || {};
  trayItems = Array.isArray(opts.items) ? opts.items.slice(0, 12) : [];
  if (!tray) {
    tray = new Tray(trayImage());
    if (!MAC) tray.on('click', showWindow); // Windows/Linux: left click opens the timer, right click the menu
  }
  const title = String(opts.title || '').slice(0, 30);
  if (MAC) tray.setTitle(title, { fontType: 'monospacedDigit' });
  tray.setToolTip(((MAC ? '' : title + ' · ') + String(opts.toolTip || 'Kanban Timer')).slice(0, 100));
  tray.setContextMenu(buildTrayMenu());
  if (win && !MAC) win.setTitle(title ? `${title} · Kanban Timer` : 'Kanban Timer');
  if (win && typeof opts.progress === 'number') win.setProgressBar(opts.progress < 0 ? -1 : Math.min(1, Math.max(0, opts.progress)));
  return true;
});

ipcMain.handle('tray:remove', () => { if (tray) { tray.destroy(); tray = null; } return true; });

ipcMain.handle('notify', (_e, body) => {
  if (!Notification.isSupported()) return false;
  const n = new Notification({ title: 'Kanban Timer', body: String(body || '').slice(0, 300), silent: true });
  n.on('click', showWindow);
  n.show();
  return true;
});

ipcMain.handle('dock:badge', (_e, text) => {
  if (app.dock) app.dock.setBadge(String(text || ''));
  else if (process.platform === 'linux') app.setBadgeCount(parseInt(text, 10) || 0);
  return true;
});

ipcMain.handle('dock:icon', (_e, dataUrl) => {
  if (!app.dock || typeof dataUrl !== 'string' || !dataUrl.startsWith('data:image/png')) return false;
  const img = nativeImage.createFromDataURL(dataUrl);
  if (!img.isEmpty()) app.dock.setIcon(img);
  return true;
});

ipcMain.handle('window:show', () => { showWindow(); return true; });

ipcMain.handle('login:supported', () => MAC || WIN);
ipcMain.handle('login:get', () => app.getLoginItemSettings().openAtLogin);
ipcMain.handle('login:set', (_e, on) => { app.setLoginItemSettings({ openAtLogin: !!on }); return app.getLoginItemSettings().openAtLogin; });

app.on('second-instance', showWindow);
app.on('activate', showWindow);
app.on('before-quit', () => { quitting = true; });
app.on('window-all-closed', () => { if (!tray) app.quit(); });

if (WIN) app.setAppUserModelId('io.github.mettafore.kanbantimer'); // needed for Windows notifications

app.whenReady().then(() => {
  app.setName('Kanban Timer');
  nativeTheme.themeSource = 'dark';
  createWindow();
});
