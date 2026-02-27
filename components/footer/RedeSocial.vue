<template>
  <a :href="url" class="group hover:bg-white rounded-md hover:text-orangePrimary py-1 px-2" target="_blank">
    <li class="cursor-pointer flex gap-2">
      <i :class="icon"></i>
      <p class="capitalize">{{ rede }}</p>
    </li>
  </a>
</template>

<script setup>
  const props = defineProps({
    icon: String,
    rede: String,
    url: String
  });
</script>