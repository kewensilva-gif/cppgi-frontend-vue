<template>
  <section class="grid sm:grid-cols-2 justify-start gap-4" v-if="noticia">
    <figure class="rounded-md overflow-hidden">
      <img class="w-full object-cover" :src="noticia.img" :alt="noticia.alt">
    </figure>
    <div>
      <h3 class="font-bold h3-size line-clamp-2">{{ noticia.title }}</h3>
      <h4 class="font-medium h4-size text-[#737373] line-clamp-4">{{ noticia.subtitle }}</h4>
    </div>
  </section>
</template>

<script setup>
const props = defineProps({
  noticia: Object
})
</script>