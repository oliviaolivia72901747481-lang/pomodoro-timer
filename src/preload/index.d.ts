export interface ElectronAPI {
  showNotification(title: string, body: string): Promise<void>
  setAlwaysOnTop(flag: boolean): Promise<void>
  getAlwaysOnTop(): Promise<boolean>
  minimizeToTray(): Promise<void>

  storeGet(key: string): Promise<unknown>
  storeSet(key: string, value: unknown): Promise<void>
  storeDelete(key: string): Promise<void>

  startTimerTick(): Promise<void>
  stopTimerTick(): Promise<void>
  updateTrayDisplay(phase: string, remainingSeconds: number): Promise<void>

  onTimerTick(callback: () => void): () => void
  onTrayShowWindow(callback: () => void): () => void
  onTrayResetTimer(callback: () => void): () => void
}

declare global {
  interface Window {
    api: ElectronAPI
  }
}
