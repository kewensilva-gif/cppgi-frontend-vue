<template>
  <section v-if="loan != null" class="w-full mx-auto">
    <header class="mb-8 flex justify-between items-center gap-4">
      <h2 class="text-3xl font-bold text-gray-800">Detalhes da Solicitação</h2>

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
            :src="`${apiUrl}/storage/${loan.image_equipament}`" 
            :alt="`Imagem do equipamento ${loan.equipament_name}`"
            class="w-full rounded-lg shadow-sm object-cover"
          />
        </figure>
        
        <!-- Detalhes do Equipamento -->
        <div class="flex flex-col gap-4">
          <section class="mb-4">
            <div class="flex justify-between gap-12">
              <h2 class="text-xl font-semibold text-gray-700 mb-2">Justificativa</h2>
              <div class="flex gap-2 items-center" v-show="loan.status === 1">
                <NuxtLink :to="{name: 'auth-equipaments-show-id', params: {id: loan.id_equipament}}" >
                  <i class="bi bi-x-circle-fill text-lg text-red-500" title="Recusar Empréstimo"></i>
                </NuxtLink>
                <NuxtLink :to="{name: 'auth-equipaments-show-id', params: {id: loan.id_equipament}}">
                  <i class="bi bi-check-circle-fill text-lg text-green-500" title="Confirmar Empréstimo"></i>
                </NuxtLink>
              </div>
            </div>
            <p class="text-gray-600">{{ loan.justification }}</p>
          </section>
          
          <dl class="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
            <div>
              <dt class="text-sm font-medium text-gray-500">Equipamento</dt>
              <dd class="mt-1 text-lg text-blue-600 underline">
                <NuxtLink :to="{name: 'auth-equipaments-show-id', params: {id: loan.id_equipament}}"  title="Ver Detalhes do Equipamento">
                  {{ loan.equipament_name }}
                </NuxtLink>
              </dd>
            </div>
            
            <div>
              <dt class="text-sm font-medium text-gray-500">Solicitante</dt>
              <dd class="mt-1 text-lg text-gray-900">{{ loan.requester_name }}</dd>
            </div>
            
            <div>
              <dt class="text-sm font-medium text-gray-500">Secretário (Autorizante)</dt>
              <dd class="mt-1 text-lg text-gray-900">{{ loan.secretary_name ?? "Não definido" }}</dd>
            </div>
            
            <div>
              <dt class="text-sm font-medium text-gray-500">Status</dt>
              <dd class="mt-1 text-md text-gray-900">
                <div class="flex items-center gap-2">
                  <i 
                    class="bi bi-circle-fill text-sm"
                    :style="`color: ${status.find(state => state.value === loan.status_number)?.color};`">
                  </i>
                  <p>{{ loan.status }}</p>
                </div>
              </dd>
            </div>
            <div>
              <dt class="text-sm font-medium text-gray-500">Dt. Solicitação</dt>
              <dd class="mt-1 text-lg text-gray-900">{{ loan.authorization_date }}</dd>
            </div>
            <div>
              <dt class="text-sm font-medium text-gray-500">Dt. Autorização</dt>
              <dd class="mt-1 text-lg text-gray-900">{{ loan.authorization_date }}</dd>
            </div>
            <div>
              <dt class="text-sm font-medium text-gray-500">Dt. Retirada</dt>
              <dd class="mt-1 text-lg text-gray-900">{{ loan.withdrawal_date }}</dd>
            </div>
            <div>
              <dt class="text-sm font-medium text-gray-500">Dt. Devolução</dt>
              <dd class="mt-1 text-lg text-gray-900">{{ loan.return_date }}</dd>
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
const authStore = useMyAuthStore();
const globalVariables = useMyGlobalsVariablesStore();
const route = useRoute()
const apiUrl = useRuntimeConfig().public.apiUrl;
const loan = ref(null);
const idPage = ref(route.params.id)
const status = ref([])
if (!globalVariables.loan || globalVariables.loan.id !== idPage.value) {
  const response = await $fetchApi(`/api/loans/${idPage.value}`);
  console.log(response)
  globalVariables.insertLoan(response.data);
  status.value = response.status_list; 
}

loan.value = globalVariables.loan;
</script>
