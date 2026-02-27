<template>
    <form class="flex flex-col gap-4">
      <label for="email">
        Email:
        <input type="text" name="email" v-model="body.email" class="input-style">
      </label>
      <label for="password">
        Senha:
        <input type="password" name="password" v-model="body.password" class="input-style">
      </label>

      <button @click.prevent="login()" class="btn-style" v-if="!loading">Entrar</button>
      <div class="btn-style" v-else><Loading size-spin="min"/></div>
      <ul class="text-center space-y-2 text-gray-700">
        <li class="cursor-pointer"><NuxtLink to="/forgot-password">Recuperar Senha</NuxtLink></li>
        <li class="cursor-pointer"><NuxtLink to="/register">Cadastrar-se</NuxtLink></li>
      </ul>
    </form>
</template>

<script setup>
definePageMeta({
  layout: 'authforms',
  middleware: 'no-auth'
})
import Cookies from 'js-cookie';
import Loading from '~/components/assets/Loading.vue';

const { $axios } = useNuxtApp();
const store = useMyAuthStore();
const router = useRouter();
const loading = ref(false);

const body = reactive({
    email: "",
    password: ""
})

const login = async () => {
  const payload = {
    email: body.email,
    password: body.password
  };

  try {
    loading.value = true;
    const response = await $axios.post('/api/login', payload);
    
    if(localStorage.getItem('userToken')) {
      localStorage.removeItem('userToken');
    }

    Cookies.set('userToken', response.data.token);
    
    store.setUserToken(response.data.token);
    store.login();
    if(store.loggedIn) {
      const user = await $axios.get('/api/user/me');
      if(user) {
        store.setUserData(user.data);
      }
      router.push('/auth/equipaments');
    }  
  } catch (error) {
    console.error('Error logging in:', error);
  }
};

</script>