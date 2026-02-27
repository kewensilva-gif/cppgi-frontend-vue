<template>
  <NuxtLink :to="{ name: namePage }" class="w-full py-3 border-b border-white flex justify-between items-center">
    <slot></slot>
  </NuxtLink>
</template>

<script setup>
const props = defineProps({
  namePage: String
});
</script>