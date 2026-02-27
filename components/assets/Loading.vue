<template>
  <div class="flex justify-center items-center h-full" v-if="sizeSpin === 'normal'">
    <div class="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
  </div>
  <div class="flex justify-center items-center h-full" v-else>
    <div class="w-6 h-6 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
  </div>
</template>

<script setup> 
const props = defineProps({
  sizeSpin: {
    type: String,
    default: 'normal'
  }
})
</script>