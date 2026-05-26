<template>
  <div>
    <h1 class="text-2xl font-bold text-gray-900 mb-4">Данные из внешнего API</h1>

    <div v-if="store.userData" class="flex flex-col sm:flex-row items-center gap-6 bg-gray-50 p-6 rounded-lg border border-gray-200 my-4">
      <img :src="store.userData.picture.large" alt="Аватар" class="w-24 h-24 rounded-full border-2 border-blue-500 shadow-sm" />
      <div>
        <h2 class="text-xl font-bold text-gray-800 mb-2">
          {{ store.userData.name.first }} {{ store.userData.name.last }}
        </h2>
        <p class="text-gray-600"><strong>Email:</strong> {{ store.userData.email }}</p>
        <p class="text-gray-600"><strong>Город:</strong> {{ store.userData.location.city }}, {{ store.userData.location.country }}</p>
        <p class="text-gray-600"><strong>Телефон:</strong> {{ store.userData.phone }}</p>
      </div>
    </div>

    <button 
      @click="store.fetchRandomUser()" 
      class="mt-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded transition"
    >
      Загрузить другого пользователя
    </button>
  </div>
</template>

<script>
import { useAppStore } from '../stores/appStore'

export default {
  data() {
    return {
      store: useAppStore()
    }
  },
  mounted() {
    this.store.fetchRandomUser()
  }
}
</script>