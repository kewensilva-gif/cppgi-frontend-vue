<template>
  <form class="flex flex-col gap-4">
    <label for="name">
      Nome Completo:
      <input type="text" name="name" v-model="registerBody.name" class="input-style" placeholder="Ex.: João Alves da Silva">
    </label>

    <label for="nickname">
      Nome de Usuário:
      <input type="text" name="nickname" v-model="registerBody.nickname" class="input-style" placeholder="joaosilva">
    </label>

    <label for="email">
      Email:
      <input type="text" name="email" v-model="registerBody.email" class="input-style" placeholder="Ex.: joao@contato.com">
    </label>

    <label for="nif">
      CPF:
      <input type="text" name="nif" v-model="registerBody.nif" class="input-style" placeholder="Ex.: 999.999.999-99">
    </label>

    <label for="password">
      Senha:
      <input type="text" name="password" v-model="registerBody.password" class="input-style" placeholder="Digite sua senha">
    </label>

    <label for="matriculation">
      Matrícula:
      <input type="text" name="matriculation" v-model="registerBody.matriculation" class="input-style" placeholder="Ex.: 202100001215">
    </label>

    <label for="phone">
      Telefone:
      <input type="text" name="phone" v-model="registerBody.phone" class="input-style" placeholder="Ex.: (79) 99999-9999">
    </label>

    <button @click.prevent="registerUser()" class="btn-style">Cadastrar</button>
    <ul class="text-center space-y-2 text-gray-700">
      <li class="cursor-pointer"><NuxtLink to="/login">Fazer Login</NuxtLink></li>
    </ul>
  </form>
</template>

<script setup>
definePageMeta({
  layout: 'authforms'
})

const { $axios } = useNuxtApp();

const registerBody = reactive({
  name: '',
  nickname: '',
  email: '',
  nif: '',
  password: '',
  matriculation: '',
  phone: ''
});

const registerUser = async () => {
  try{
    console.log('body', registerBody)
    await $axios.post('/api/register', registerBody).then(response => {
      console.log(response);
    });
  } catch(error){
    console.log(error);
  }
}
</script>