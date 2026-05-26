<template>
  <div>
    <h1 class="text-2xl font-bold text-gray-900 mb-4">Отправка данных на сервер (POST)</h1>
    <p class="text-gray-600 mb-4">Заполните форму для имитации отправки JSON данных методом POST.</p>

    <form @submit.prevent="handleSubmit" class="space-y-4">
      <div class="flex flex-col">
        <label for="title" class="font-medium text-gray-700">Заголовок публикации:</label>
        <input 
          type="text" 
          id="title" 
          v-model="form.title" 
          placeholder="Введите заголовок..." 
          class="p-2 border border-gray-300 rounded mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500" 
          required 
        />
      </div>

      <div class="flex flex-col">
        <label for="body" class="font-medium text-gray-700">Текст сообщения:</label>
        <textarea 
          id="body" 
          v-model="form.body" 
          placeholder="Введите текст сообщения..." 
          class="p-2 border border-gray-300 rounded mt-1 h-28 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500" 
          required
        ></textarea>
      </div>

      <button 
        type="submit" 
        class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded transition"
      >
        Отправить данные
      </button>
    </form>

    <div v-if="store.postResponse" class="bg-green-50 text-green-800 p-4 rounded-lg border border-green-200 mt-6">
      <h3 class="font-bold text-lg mb-1">Успешный ответ от сервера:</h3>
      <p class="text-sm mb-2">Данные отправлены в JSON формате:</p>
      <div class="bg-gray-800 text-gray-100 p-4 rounded text-xs">{{store.postResponse}}</div>
    </div>
  </div>
</template>

<script>
import { useAppStore } from '../stores/appStore'

export default {
  data() {
    return {
      store: useAppStore(),
      form: {
        title: '',
        body: '',
        userId: 1
      }
    }
  },
  methods: {
    async handleSubmit() {
      await this.store.sendPostData(this.form)
      this.form.title = ''
      this.form.body = ''
    }
  }
}
</script>