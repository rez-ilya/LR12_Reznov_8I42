<template>
  <div class="max-w-3xl mx-auto my-8 px-4">
    
    <header class="bg-white p-4 rounded-lg shadow mb-6">
      <nav class="flex justify-center gap-6">
        <router-link 
          to="/" 
          class="text-gray-600 font-semibold hover:text-blue-600 pb-1 transition"
          active-class="text-blue-600 border-b-2 border-blue-600"
        >
          Главная
        </router-link>
        <router-link 
          to="/api-data" 
          class="text-gray-600 font-semibold hover:text-blue-600 pb-1 transition"
          active-class="text-blue-600 border-b-2 border-blue-600"
        >
          Данные API
        </router-link>
        <router-link 
          to="/form" 
          class="text-gray-600 font-semibold hover:text-blue-600 pb-1 transition"
          active-class="text-blue-600 border-b-2 border-blue-600"
        >
          Форма отправки
        </router-link>
      </nav>
    </header>

    <main class="bg-white p-6 rounded-lg shadow">
      <router-view />
    </main>

  </div>
</template>

<script>
</script>