<template>
  <section class="w-full flex flex-col gap-6 py-4 justify-center items-center">
    <h2 class="text-2xl font-semibold">Bem-Vindo ao Sistema CLIFQ</h2>
  </section>
</template>

<script setup>
definePageMeta({
  layout: 'auth',
  middleware: 'auth'
})
</script>