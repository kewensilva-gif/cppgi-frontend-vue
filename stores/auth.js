import { defineStore } from 'pinia'

export const useMyAuthStore = defineStore('auth', {
  state: () => ({ 
    loggedIn: null,
    userToken: null,
    userData: null
  }),
  actions: {
    login() {
      this.loggedIn = true; 
    },
    logout() {
      this.loggedIn = null;
      this.userToken = null;
      this.userData = null;
    },
    setUserData(userData) {
      this.userData = userData;
    },
    setUserToken(userToken) {
      this.userToken = userToken;
    }
  },
  persist: true
})
