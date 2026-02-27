<template>
  <footer class="bg-[#404040] w-full py-6 px-6 shadow mt-10">
    <nav class="grid md:grid-cols-4 text-white items-center justify-center md:items-start gap-y-4">
      <section class="flex w-full flex-col gap-4 max-md:justify-center max-md:items-center">
        <figure class="w-[150px]">
          <LogoWhite />
          <figcaption>Logo branco do Condomínio de Laboratórios Integrados de Física e Química</figcaption>
        </figure>
        <p class="max-md:text-center">Condomínio de Laboratórios Integrados de Física e Química</p>
      </section>
      
      <section class="flex flex-col justify-center col-span-2 items-center">
        <h3 class="text-[18px]">Menu</h3>
        <ul class="flex flex-col justify-center items-center">
          <li class="group px-4 py-2 hover:bg-white hover:text-orangePrimary cursor-pointer rounded hover:font-semibold duration-500 ease-in-out">
            <NuxtLink to="/" class="group-hover:underline">Início</NuxtLink>
          </li>
        </ul>
      </section>
      
      <section class="flex flex-col justify-center items-center gap-2">
        <h3 class="text-[18px]">Redes sociais</h3>
        <ul class="flex flex-col justify-start items-start text-[15px]">
          <FooterRedeSocial rede="whatsapp" icon="bi bi-whatsapp" url="https://www.google.com/"/>
          <FooterRedeSocial rede="facebook" icon="bi bi-facebook" url="https://www.google.com/"/>
          <FooterRedeSocial rede="instagram" icon="bi bi-instagram" url="https://www.google.com/"/>
        </ul>
      </section>
    </nav>
  </footer>
</template>

<script setup>

</script>

<style>

</style>