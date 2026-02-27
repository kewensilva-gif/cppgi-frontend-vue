<template>
  <section v-if="equipament != null" class="w-full mx-auto">
    <header class="mb-8 flex justify-between items-center gap-4">
      <h2 class="text-3xl font-bold text-gray-800">{{ equipament.name }}</h2>

      <div class="flex gap-4 justify-end items-center">
        <AssetsBackButton />
        <NuxtLink
          v-show="authStore.userData && (authStore.userData.role_id === 1 || authStore.userData.role_id === 2)"
          :to="{ name: 'auth-equipaments-edit-id', params: { id: idPage } }"
          class="py-3 px-6 bg-[#242221] rounded-md text-white font-medium transition hover:bg-[#3a3836]"
          aria-label="Editar este equipamento"
        >
          <span class="flex items-center gap-2">
            <i class="fas fa-edit"></i> Editar
          </span>
        </NuxtLink>
      </div>
    </header>

    <article class="bg-white rounded-lg shadow-md p-6">      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <!-- Imagem do Equipamento -->
        <figure class="mb-6">
          <img 
            :src="`${apiUrl}/storage/${equipament.image}`" 
            :alt="`Imagem do equipamento ${equipament.name}`" 
            class="w-full rounded-lg shadow-sm object-cover"
          />
        </figure>
        
        <!-- Detalhes do Equipamento -->
        <div class="flex flex-col gap-4">
          <section class="mb-4">
            <h2 class="text-xl font-semibold text-gray-700 mb-2">Descrição</h2>
            <p class="text-gray-600">{{ equipament.description }}</p>
          </section>
          
          <dl class="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
            <div>
              <dt class="text-sm font-medium text-gray-500">Marca</dt>
              <dd class="mt-1 text-lg text-gray-900">{{ equipament.brand }}</dd>
            </div>
            
            <div>
              <dt class="text-sm font-medium text-gray-500">Modelo</dt>
              <dd class="mt-1 text-lg text-gray-900">{{ equipament.model }}</dd>
            </div>
            
            <div>
              <dt class="text-sm font-medium text-gray-500">Número do Ativo</dt>
              <dd class="mt-1 text-lg text-gray-900">{{ equipament.asset_number }}</dd>
            </div>
            
            <div>
              <dt class="text-sm font-medium text-gray-500">Número do Fabricante</dt>
              <dd class="mt-1 text-lg text-gray-900">{{ equipament.manufacturer_number }}</dd>
            </div>
            
            <div class="sm:col-span-2">
              <dt class="text-sm font-medium text-gray-500">Status</dt>
              <dd class="mt-1">
                <span 
                  :class="[
                    'inline-flex items-center px-3 py-1 rounded-full text-sm font-medium',
                    equipament.loaned ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'
                  ]"
                >
                  {{ equipament.loaned ? 'Emprestado' : 'Disponível' }}
                </span>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </article>
  </section>
</template>

<script setup>
definePageMeta({
  layout: 'auth',
  middleware: 'auth'
})

const { $fetchApi } = useNuxtApp();
const globalVariables = useMyGlobalsVariablesStore();
const route = useRoute();
const apiUrl = useRuntimeConfig().public.apiUrl;
const equipament = ref(null);
const idPage = ref(route.params.id)
const authStore = useMyAuthStore();
if (!globalVariables.equipament || globalVariables.equipament.id !== idPage.value) {
  const response = await $fetchApi(`/api/equipaments/${idPage.value}`);
  globalVariables.insertEquipament(response);
}

equipament.value = globalVariables.equipament;
</script>
