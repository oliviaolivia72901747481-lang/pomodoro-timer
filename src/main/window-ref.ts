import type { BrowserWindow } from 'electron'

let currentWindow: BrowserWindow | null = null

export function setWindowRef(win: BrowserWindow | null): void {
  currentWindow = win
}

export function getWindowRef(): BrowserWindow | null {
  return currentWindow
}
