import { Tray, Menu, nativeImage, app } from 'electron'
import { getWindowRef } from './window-ref'

let tray: Tray | null = null
let isQuitting = false

function createTrayIcon(): nativeImage {
  // Create a simple 16x16 icon programmatically (red circle = pomodoro)
  const size = 16
  const canvas = Buffer.alloc(size * size * 4)

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4
      const dx = x - size / 2
      const dy = y - size / 2
      const dist = Math.sqrt(dx * dx + dy * dy)

      if (dist < size / 2 - 1) {
        canvas[idx] = 231     // R
        canvas[idx + 1] = 76  // G
        canvas[idx + 2] = 60  // B
        canvas[idx + 3] = 255 // A
      } else if (dist < size / 2 + 1) {
        canvas[idx] = 255
        canvas[idx + 1] = 255
        canvas[idx + 2] = 255
        canvas[idx + 3] = 255
      }
    }
  }

  return nativeImage.createFromBuffer(canvas, { width: size, height: size })
}

export function createTray(): void {
  tray = new Tray(createTrayIcon())
  updateTrayMenu()

  tray.setToolTip('Pomodoro Timer - 空闲')

  tray.on('double-click', () => {
    const win = getWindowRef()
    if (win) {
      win.show()
      win.focus()
    }
  })
}

function updateTrayMenu(): void {
  if (!tray) return

  const contextMenu = Menu.buildFromTemplate([
    {
      label: 'Pomodoro Timer',
      enabled: false
    },
    { type: 'separator' },
    {
      label: '显示窗口',
      click: () => {
        const win = getWindowRef()
        if (win) {
          win.show()
          win.focus()
        }
      }
    },
    {
      label: '重置计时器',
      click: () => {
        const win = getWindowRef()
        if (win) {
          win.webContents.send('tray:reset-timer')
        }
      }
    },
    { type: 'separator' },
    {
      label: '退出',
      click: () => {
        isQuitting = true
        app.quit()
      }
    }
  ])

  tray.setContextMenu(contextMenu)
}

export function updateTrayDisplay(phase: string, remainingSeconds: number): void {
  if (!tray) return

  const mm = Math.floor(remainingSeconds / 60)
  const ss = remainingSeconds % 60
  const timeStr = `${mm.toString().padStart(2, '0')}:${ss.toString().padStart(2, '0')}`

  const labelMap: Record<string, string> = {
    idle: '空闲',
    focus: '专注中',
    shortBreak: '短休息',
    longBreak: '长休息'
  }
  const phaseLabel = labelMap[phase] ?? ''

  tray.setToolTip(`Pomodoro Timer - ${timeStr} ${phaseLabel}`)
}
