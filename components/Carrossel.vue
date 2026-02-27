<template>
  <div class="carousel w-full">
    <div
      v-for="(slide, index) in slides"
      :key="index"
      :id="'slide' + (index + 1)"
      class="carousel-item relative w-full"
      :class="{ active: index === currentSlide }"
      :items-to-show="3"
    >
    <NuxtLink :to="slide.href">
      <img
        :src="slide.img"
        class="w-full md:h-auto lg:h-[450px] 2xl:h-[600px]"
      />
    </NuxtLink>
      <div
        class="absolute md:left-12 left-0 right-0 md:right-12 top-1/2 z-10 flex -translate-y-1/2 transform justify-between"
      >
        <button
          class=" h-[36px] w-[36px] rounded-full text-white"
          @click="prevSlide"
        >
          ❮
        </button>
        <button
          class=" h-[36px] w-[36px] rounded-full text-white"
          @click="nextSlide"
        >
          ❯
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";

const props = defineProps({
  slides: Object
});

/* Começo: Definição das ações do carrossel */
const currentSlide = ref(0);
let intervalId;

// Passa para o próximo slide clicando na setinha direita
const nextSlide = () => {
  currentSlide.value = (currentSlide.value + 1) % props.slides.length;
};

// Passa para o slide anterior clicando na setinha esquerda
const prevSlide = () => {
  currentSlide.value = (currentSlide.value + props.slides.length - 1) % props.slides.length;
};

// Passa o slide automaticamente com um intervalo de 4 segundos.
// Esse intervalo é definido quando a página já está montada
onMounted(() => {
  intervalId = setInterval(() => {
    nextSlide();
  }, 4000);
});

// limpa o intervalo quando a página é desmontada, ou seja, quando é recarregada
onUnmounted(() => {
  clearInterval(intervalId);
});
/* Fim: Definição das ações do carrossel */

</script>

<style>
.carousel-item {
  display: none;
}

.carousel-item.active {
  display: block;
}
</style>