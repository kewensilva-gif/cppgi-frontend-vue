<template>
  <div class="flex flex-col items-center w-full min-h-lvh">
    <header class="w-full bg-orangePrimary shadow">
      <NavBar />
    </header>
    <main class="h-full w-full flex items-center justify-center py-10">
      <section class="w-2/6 p-6 rounded-lg shadow-lg bg-white border border-slate-200">
        <div class="bg-white pt-2 pb-4 px-4 rounded-lg">
          <figure class="px-10 bg-white cursor-pointer mb-8 border-b pb-8 mx-auto my-0 flex justify-center items-center">
            <LogoAuth />
            <figcaption>Logotipo do condomínio de laboratórios integrados de física e química</figcaption>
          </figure>
          <slot></slot>
        </div>
      </section>
    </main>
    <footer></footer>
  </div>
</template>

<script setup>
  console.log("ta no estilo")
</script>