// The only bridge between the timer page and macOS. Exposes a small, fixed API.
const { contextBridge, ipcRenderer } = require('electron');

let trayClick = null;
ipcRenderer.on('tray-click', (_e, i) => { if (trayClick) trayClick(i); });

contextBridge.exposeInMainWorld('kanbanDesktop', {
  platform: process.platform,
  setTray: (opts, onClick) => { trayClick = onClick; return ipcRenderer.invoke('tray:set', opts); },
  removeTray: () => ipcRenderer.invoke('tray:remove'),
  notify: body => ipcRenderer.invoke('notify', body),
  setBadge: text => ipcRenderer.invoke('dock:badge', text),
  setDockIcon: dataUrl => ipcRenderer.invoke('dock:icon', dataUrl),
  showWindow: () => ipcRenderer.invoke('window:show'),
  openAtLoginSupported: () => ipcRenderer.invoke('login:supported'),
  getOpenAtLogin: () => ipcRenderer.invoke('login:get'),
  setOpenAtLogin: on => ipcRenderer.invoke('login:set', on)
});
