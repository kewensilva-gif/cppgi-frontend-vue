<template>
  <section class="w-full flex flex-col gap-12 justify-center">
    <header class="flex justify-between items-center">
      <h2 class="text-3xl font-bold text-gray-800">Lista de Equipamentos</h2>
      <NuxtLink 
        v-show="authStore.userData && (authStore.userData.role_id === 1 || authStore.userData.role_id === 2)"
        :to="{ name: 'auth-equipaments-create' }"
        class="text-center py-3 px-8 bg-[#242221] rounded-md text-white font-medium"
      >
        Novo Equipamento
      </NuxtLink>
    </header>
    <section v-if="equipaments && equipaments.length && !loading" aria-label="Lista de Equipamentos">
      <ul class="grid md:grid-cols-2 xl:grid-cols-4 w-full justify-items-center gap-4">
        <li
          v-for="equipament in equipaments"
          :key="equipament.id"
          class="h-[360px] overflow-hidden rounded-lg shadow-lg flex flex-col w-full pb-4 justify-between"
        >
          <div class="flex-1 flex flex-col">
            <div class="w-full overflow-hidden min-h-[50px] max-h-[200px] mb-4 relative">
              <img
                v-if="equipament.image"
                :src="apiUrl + '/storage/' + equipament.image"
                :alt="equipament.name"
                class="object-fit"
              />
              <img
                v-else
                src="@/assets/imgs/no-image.png"
                :alt="equipament.name"
                class="object-fit"
              />
              <div class="absolute top-2 right-2 flex gap-2">
                <NuxtLink 
                  class="z-10 w-8 h-8 rounded-full flex justify-center items-center bg-[#00000093] shadow"
                  :to="
                  { 
                    name: 'auth-equipaments-show-id', 
                    params: { id: equipament.id } 
                  }" 
                  title="Ver detalhes do equipamento">
                  <i class="bi bi-eye-fill text-blue-400"></i>
                </NuxtLink>
                <NuxtLink 
                  v-show="authStore.userData && (authStore.userData.role_id === 1 || authStore.userData.role_id === 2)"
                  class="z-10 w-8 h-8 rounded-full flex justify-center items-center bg-[#00000093] shadow"
                  :to="
                  { 
                    name: 'auth-equipaments-edit-id', 
                    params: { id: equipament.id } 
                  }" 
                  title="Editar equipamento">
                  <i class="bi bi-pencil-fill text-blue-400"></i>
                </NuxtLink>
              </div>
            </div>
            <div class="flex flex-col px-4 gap-4">
              <h2 class="font-semibold text-lg">{{ equipament.name }}</h2>
              <!-- <p class="line-clamp-3 tracking-tight">{{ equipament.description }}</p> -->
            </div>
          </div>
          <button
            @click="openModal(equipament)"
            :disabled="equipament.loaned === 1"
            :style="equipament.loaned === 1 ? 'background-color: #E6E6E6;' : ''"
            class="py-3 px-6 w-[80%] mx-auto bg-[#f1d84b] rounded-md text-grayPrimary font-medium transition hover:bg-[#d04a21] flex items-center justify-center gap-2"
          >
            Solicitar Empréstimo
          </button>
        </li>
      </ul>
    </section>
     <!-- Modal -->
    <div
      v-if="selectedEquipament"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
    >
      <div class="bg-white p-6 rounded-lg w-full max-w-md">
        <h3 class="text-xl font-semibold mb-4">Justificativa de Empréstimo</h3>
        <textarea
          v-model="justification"
          rows="4"
          class="w-full border border-gray-300 rounded p-2 mb-4"
          placeholder="Descreva sua justificativa..."
        ></textarea>
        <div class="flex justify-end gap-4">
          <button @click="closeModal" class="px-4 py-2 bg-gray-300 rounded">Cancelar</button>
          <button @click="requestLoansEquipament(selectedEquipament.id)" class="px-4 py-2 bg-blue-600 text-white rounded">Confirmar</button>
        </div>
      </div>
    </div>

    <section v-if="loading" class="flex justify-center items-center h-[70vh]" aria-label="Carregando">
      <AssetsLoading />
    </section>

    <nav class="my-4 flex justify-between items-center" aria-label="Paginação">
      <button
        @click="previousPage"
        :disabled="currentPage === 1"
        class="py-2 px-6 border-[2px] border-[#242221] rounded-md text-[#242221] cursor-pointer hover:bg-[#e9e9e9]"
      >
        Voltar
      </button>

      <ul class="flex" role="list">
        <li
          v-for="pageNumber in getPageNumbers()"
          :key="pageNumber"
        >
          <button
            @click="changePage(pageNumber)"
            :class="{
              'bg-[#242221] text-white': pageNumber === currentPage,
              'bg-gray-200 text-gray-700': pageNumber !== currentPage,
            }"
            class="mx-1 text-[12px] cursor-pointer rounded-lg w-[40px] py-1 focus:outline-none"
            :aria-current="pageNumber === currentPage ? 'page' : null"
          >
            {{ pageNumber }}
          </button>
        </li>
      </ul>

      <button
        @click="nextPage"
        :disabled="currentPage === totalPages"
        class="py-2 px-6 bg-[#242221] rounded-md text-white border cursor-pointer hover:bg-[#242221]"
      >
        Próxima
      </button>
    </nav>
    
  </section>
</template>

<script setup>
definePageMeta({
  layout: 'auth',
  middleware: 'auth'
})

let equipaments = ref([]);
const { $axios } = useNuxtApp(); 
const apiUrl = useRuntimeConfig().public.apiUrl;
const authStore = useMyAuthStore();
const loading = ref(true);

const justification = ref('');
const selectedEquipament = ref(null);

function openModal(equipament) {
  selectedEquipament.value = equipament;
  justification.value = '';
}

function closeModal() {
  selectedEquipament.value = null;
}

// Paginação
const route = useRoute();
const router = useRouter();
const currentPage = ref(Number(route.query.page) || 1);
const totalPages = ref(1);

const previousPage = () => {
  if (currentPage.value > 1) {
    changePage(currentPage.value - 1);
  }
};

const nextPage = () => {
  if (currentPage.value < totalPages.value) {
    changePage(currentPage.value + 1);
  }
};

const changePage = (page) => {
  currentPage.value = page;
  router.replace({ query: { page } });
  getEquipaments();
};

const getEquipaments = async () => {
  try {
    loading.value = true;
    const response = await $axios.get(
      `api/equipaments?page=${currentPage.value}`
    );
   
    equipaments.value = response.data.original.data.data;
    totalPages.value = Math.round(response.data.original.data.total / response.data.original.data.per_page);
    loading.value = false;
  } catch(error) {
    console.log('error', error);
  };
};

const getPageNumbers = () => {
  const maxPage = Math.min(totalPages.value, currentPage.value + 3);
  const minPage = Math.max(1, currentPage.value - 3);
  return Array.from(
    { length: maxPage - minPage + 1 },
    (_, index) => minPage + index
  );
};

const requestLoansEquipament = async (idEquipament) => {
  const payload = {
    "id_requester": authStore.userData.id,
    "id_equipament": idEquipament,
    "justification": justification.value
  }
  const response = await $axios.post('api/loans', payload);
  closeModal();
}

onMounted(() => {
  getEquipaments();
});

</script>