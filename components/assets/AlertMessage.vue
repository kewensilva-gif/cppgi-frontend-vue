<template>
  <Transition name="fade">
    <div
      v-if="alert.visible"
      :class="[
        'fixed top-5 right-5 z-50 px-4 py-3 rounded-lg shadow-lg text-white max-w-xs',
        typeClass
      ]"
    >
      {{ alert.message }}
    </div>
  </Transition>
</template>

<script setup>
import { computed } from 'vue'
const alert = useAlertStore()

onMounted(() => {
  alert.checkPersistedAlert()
})

const typeClass = computed(() => {
  return {
    success: 'bg-green-500',
    error: 'bg-red-500',
    info: 'bg-blue-500',
    warning: 'bg-yellow-500 text-black'
  }[alert.type] || 'bg-gray-800'
})
</script>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.5s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
