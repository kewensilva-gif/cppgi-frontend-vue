<template>
    <div class="flex flex-col items-center w-full min-h-lvh">
      <HeaderComp>
        <div class="w-full bg-white py-4 sm:px-6 text-end max-sm:text-[12px] px-5">
          <NuxtLink v-if="!authStore.loggedIn"
            to="/login" 
            class="font-medium py-2 px-4 rounded-md shadow">
            Faça o Login 
            <i class="bi bi-box-arrow-in-right align-middle"></i>
          </NuxtLink>
          <NuxtLink v-else
            to="/auth" 
            class="font-medium py-2 px-4 rounded-md shadow">
            Área do Usuário
          </NuxtLink>
        </div>
      </HeaderComp>
      <main class="h-full w-full flex flex-col gap-10">
        <slot></slot>
      </main>
      <Footer />
    </div>
</template>

<script setup>
const authStore = useMyAuthStore();
</script>