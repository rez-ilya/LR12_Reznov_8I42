import { defineStore } from 'pinia'

export const useAppStore = defineStore('appStore', {
  state: () => ({
    userData: null,
    postResponse: null
  }),
  actions: {

    async fetchRandomUser() {
      const response = await fetch('https://randomuser.me/api/')
      const data = await response.json()
      this.userData = data.results[0]
    },

    async sendPostData(formData) {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      const data = await response.json()
      this.postResponse = data
    }
  }
})