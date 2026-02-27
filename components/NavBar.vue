<template>
  <div>
    <nav class="hidden sm:grid sm:grid-cols-3 text-white items-center my-6 mx-6">
      <NuxtLink to="/" class="w-[150px]"><LogoWhite /></NuxtLink>
      
      <ul class="flex justify-center">
        <li class="group px-4 py-2 hover:bg-white hover:text-orangePrimary cursor-pointer rounded hover:font-semibold duration-500 ease-in-out">
          <NuxtLink to="/" class="group-hover:underline">Início</NuxtLink>
        </li>
      </ul>
      <ul class="flex justify-end items-center gap-4 text-[24px]">
        <li class="cursor-pointer">
          <i class="bi bi-whatsapp"></i>
        </li>
        <li class="cursor-pointer">
          <i class="bi bi-facebook"></i>
        </li>
        <li class="cursor-pointer">
          <i class="bi bi-instagram"></i>
        </li>
      </ul>
    </nav>
    <!-- Mobile -->
    <nav
      class="sm:hidden flex bg-[#FAFAFA] w-full items-center justify-between px-[5%] py-2">
      <NuxtLink to="/"><LogoWhite /></NuxtLink>
        
      <button
        class="relative inline-flex h-[36px] items-center justify-center rounded border p-1 text-base text-[#000]"
        @click="menuOpen()">
        <i class="bi bi-list text-[24px] text-[#303030]"></i>
      </button>
      <ul
        class="absolute top-[3.25rem] z-20 w-full bg-[#FAFAFA] px-2 py-2 lg:static lg:flex lg:w-auto lg:items-center lg:px-0 lg:py-2 lg:pb-0 ease-in-out duration-300 space-y-1"
        :class="[open ? 'left-0' : 'left-[-100%]']">
          <li class="hover:bg-orangePrimary cursor-pointer rounded duration-500 ease-in-out py-2 px-2 hover:text-white hover:font-light">
            <NuxtLink to="/" class="group-hover:underline">Início</NuxtLink>
          </li>
      </ul>
    </nav>
  </div>
</template>

<script setup>
const open = ref(false);
const menuOpen = () => {
  open.value = !open.value;
};
const closeMenu = () => {
  open.value = false; // Fecha o menu
};
</script>

<style>

</style>