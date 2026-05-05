import Store from 'electron-store'

const store = new Store({
  name: 'config',
  defaults: {
    schemaVersion: 1,
    tasks: [],
    timerSettings: {
      focusDuration: 25,
      shortBreakDuration: 5,
      longBreakDuration: 15,
      longBreakInterval: 4,
      autoStartBreaks: false,
      autoStartFocus: false
    },
    pomodoroRecords: [],
    alwaysOnTop: false
  }
})

export default store
