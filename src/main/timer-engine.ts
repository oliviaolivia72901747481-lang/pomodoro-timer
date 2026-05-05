import { BrowserWindow } from 'electron'

let tickInterval: NodeJS.Timeout | null = null

export function startTicking(win: BrowserWindow): void {
  if (tickInterval) return
  tickInterval = setInterval(() => {
    if (!win.isDestroyed()) {
      win.webContents.send('timer:tick')
    }
  }, 1000)
}

export function stopTicking(): void {
  if (tickInterval) {
    clearInterval(tickInterval)
    tickInterval = null
  }
}
