<template>
  <form class="flex flex-col gap-4">
    <label for="email">
      Email:
      <input type="text" name="email" v-model="resetPassBody.email" class="input-style">
    </label>

    <button @click.prevent="resetPassword()" class="btn-style">Enviar</button>
    <ul class="text-center space-y-2 text-gray-700">
      <li class="cursor-pointer"><NuxtLink to="/login">Fazer Login</NuxtLink></li>
      <li class="cursor-pointer"><NuxtLink to="/register">Cadastrar-se</NuxtLink></li>
    </ul>
  </form>
</template>

<script setup>
definePageMeta({
    layout: 'authforms',
})

const { $axios } = useNuxtApp();

const resetPassBody = reactive({
  email: ''
})

const resetPassword = async () => {
  try {
    const response = await $axios.post('/api/forgot-password', resetPassBody)

    console.log(response)
  } catch(error) {
    console.log(error);
  }
}
</script>