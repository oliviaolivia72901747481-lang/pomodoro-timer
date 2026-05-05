import { ipcMain, BrowserWindow } from 'electron'
import { startTicking, stopTicking } from './timer-engine'
import { showNotification } from './notification'
import { updateTrayDisplay } from './tray'
import store from './store'
import { getWindowRef } from './window-ref'

export function registerIpcHandlers(): void {
  // Timer controls
  ipcMain.handle('timer:start-tick', async () => {
    const win = getWindowRef()
    if (win) startTicking(win)
  })

  ipcMain.handle('timer:stop-tick', async () => {
    stopTicking()
  })

  // Data persistence
  ipcMain.handle('store:get', async (_event, key: string) => {
    return store.get(key)
  })

  ipcMain.handle('store:set', async (_event, key: string, value: unknown) => {
    store.set(key, value)
  })

  ipcMain.handle('store:delete', async (_event, key: string) => {
    store.delete(key)
  })

  // Notifications
  ipcMain.handle('notification:show', async (_event, title: string, body: string) => {
    showNotification(title, body)
  })

  // Window controls
  ipcMain.handle('window:set-always-on-top', async (_event, flag: boolean) => {
    const win = getWindowRef()
    if (win) {
      win.setAlwaysOnTop(flag)
      store.set('alwaysOnTop', flag)
    }
  })

  ipcMain.handle('window:get-always-on-top', async () => {
    return store.get('alwaysOnTop', false) as boolean
  })

  ipcMain.handle('window:minimize-to-tray', async () => {
    const win = getWindowRef()
    if (win) win.hide()
  })

  // Tray display
  ipcMain.handle('tray:update-display', async (_event, phase: string, remainingSeconds: number) => {
    updateTrayDisplay(phase, remainingSeconds)
  })
}
