import { contextBridge, ipcRenderer } from 'electron'

const api = {
  showNotification: (title: string, body: string) =>
    ipcRenderer.invoke('notification:show', title, body),

  setAlwaysOnTop: (flag: boolean) =>
    ipcRenderer.invoke('window:set-always-on-top', flag),
  getAlwaysOnTop: () =>
    ipcRenderer.invoke('window:get-always-on-top'),
  minimizeToTray: () =>
    ipcRenderer.invoke('window:minimize-to-tray'),

  storeGet: (key: string) => ipcRenderer.invoke('store:get', key),
  storeSet: (key: string, value: unknown) => ipcRenderer.invoke('store:set', key, value),
  storeDelete: (key: string) => ipcRenderer.invoke('store:delete', key),

  startTimerTick: () => ipcRenderer.invoke('timer:start-tick'),
  stopTimerTick: () => ipcRenderer.invoke('timer:stop-tick'),
  updateTrayDisplay: (phase: string, remainingSeconds: number) =>
    ipcRenderer.invoke('tray:update-display', phase, remainingSeconds),

  onTimerTick: (callback: () => void) => {
    ipcRenderer.on('timer:tick', callback)
    return () => ipcRenderer.removeListener('timer:tick', callback)
  },
  onTrayShowWindow: (callback: () => void) => {
    ipcRenderer.on('tray:show-window', callback)
    return () => ipcRenderer.removeListener('tray:show-window', callback)
  },
  onTrayResetTimer: (callback: () => void) => {
    ipcRenderer.on('tray:reset-timer', callback)
    return () => ipcRenderer.removeListener('tray:reset-timer', callback)
  }
}

contextBridge.exposeInMainWorld('api', api)
