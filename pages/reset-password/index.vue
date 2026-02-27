<template>
  <div>
    <form action="" class="flex flex-col">
      <label for="email">email</label>
      <input type="text" name="email" v-model="resetPassBody.email">

      <label for="password">password</label>
      <input type="text" name="password" v-model="resetPassBody.password">

      <label for="password_confirmation">password_confirmation</label>
      <input type="text" name="password_confirmation" v-model="resetPassBody.password_confirmation">

      <button @click.prevent="resetPassword()">Enviar</button>
    </form>
  </div>
</template>

<script setup>
const {$axios} = useNuxtApp();
import Cookies from 'js-cookie';

const resetPassBody = reactive({
  token: Cookies.get('userToken'),
  email: '',
  password: '',
  password_confirmation: ''
})

const resetPassword = async () => {
  try {
    const response = await $axios.post('api/reset-password', resetPassBody)

    console.log(response)
  } catch(error) {
    console.log(error);
  }
}
</script>

<style>

</style>