import { defineStore } from 'pinia'

export const useAlertStore = defineStore('alert', {
  state: () => ({
    message: '',
    type: 'success',
    visible: false
  }),
  actions: {
    show(message, type = 'success', duration = 3000) {
      this.message = message
      this.type = type
      this.visible = true

      localStorage.setItem('pendingAlert', JSON.stringify({
        message,
        type,
        duration
      }))

      setTimeout(() => {
        this.visible = false
        localStorage.removeItem('pendingAlert')
      }, duration)
    },
    checkPersistedAlert() {
      const saved = localStorage.getItem('pendingAlert')
      if (saved) {
        const { message, type, duration } = JSON.parse(saved)
        this.show(message, type, duration)
      }
    }
  }
})
