import { reactive } from 'vue'

const STORAGE_KEY = 'auth.user.v1'

export const authStore = reactive({
  currentUser: null,

  loadFromStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return
      this.currentUser = JSON.parse(raw)
    } catch (_) {}
  },

  saveToStorage() {
    try {
      if (this.currentUser) localStorage.setItem(STORAGE_KEY, JSON.stringify(this.currentUser))
      else localStorage.removeItem(STORAGE_KEY)
    } catch (_) {}
  },

  get isAuthenticated() {
    return !!this.currentUser
  },

  signIn(email) {
    this.currentUser = { id: Date.now(), email }
    this.saveToStorage()
  },

  signUp(email) {
    this.currentUser = { id: Date.now(), email }
    this.saveToStorage()
  },

  signOut() {
    this.currentUser = null
    this.saveToStorage()
  }
})

if (typeof window !== 'undefined') {
  authStore.loadFromStorage()
}


