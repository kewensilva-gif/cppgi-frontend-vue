<template>
  <section class="w-full flex flex-col gap-4 justify-center">
    <header class="flex justify-between items-center mb-4">
      <h2 class="text-3xl font-bold text-gray-800">Lista de Empréstimos</h2>
      <!-- <NuxtLink
        :to="{ name: 'auth-loans-create' }"
        class="text-center py-3 px-8 bg-[#242221] rounded-md text-white font-medium"
      >
        Novo Equipamento
      </NuxtLink> -->
    </header>
    <section class="flex items-center gap-4" v-if="loans && loans.length && !loading">
      <h4 class="font-semibold text-sm"> Status:</h4>
      <ul class="flex gap-4">
        <li v-for="state in status" :key="state.value" class="flex items-center gap-1">
          <i class="bi bi-circle-fill" :style="`color: ${state.color};`"></i>
          <p class="text-xs">{{ state.label }}</p>
        </li>
      </ul>
    </section>
    <div v-if="loans && loans.length && !loading" class="w-full bg-white shadow-md rounded-lg overflow-hidden">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th scope="col" class="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
              <th scope="col" class="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th scope="col" class="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Solicitante</th>
              <th scope="col" class="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Equipamento</th>
              <th scope="col" class="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Dt. Retirada</th>
              <th scope="col" class="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Dt. Devolução</th>
              <th scope="col" class="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Dt. Solicitação</th>
              <th scope="col" class="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="loan in loans" :key="loan.id">
              <td class="px-6 py-3 text-center text-sm">{{ loan.id }}</td>
              <td class="px-6 py-3 text-center text-sm">
                <i 
                  class="bi bi-circle-fill"
                  :style="`color: ${status.find(state => state.value === loan.status_number)?.color};`">
                </i>
              </td>
              <td class="px-6 py-3 text-center text-sm">{{ loan.requester_name }}</td>
              <td class="px-6 py-3 text-center text-sm">
                <NuxtLink :to="{name: 'auth-equipaments-show-id', params: {id: loan.id_equipament}}">
                  <i class="bi bi-link text-3xl text-blue-400" title="Ver Equipamento"></i>
                </NuxtLink>
              </td>
              <td class="px-6 py-3 text-center text-sm">{{ loan.withdrawal_date ?? "Não retirado" }}</td>
              <td class="px-6 py-3 text-center text-sm">{{ loan.return_date ?? "Não devolvido" }}</td>
              <td class="px-6 py-3 text-center text-sm">{{ loan.created_at }}</td>
              <td class="px-6 py-3 text-center text-sm flex justify-center items-center gap-2">
                <NuxtLink :to="{name: 'auth-loans-show-id', params: {id: loan.id}}">
                  <i class="bi bi-eye-fill text-2xl text-blue-500" title="Ver Detalhes"></i>
                </NuxtLink>
                <AssetsActionButton action="refuse" :id="loan.id" v-show="loan.status_number === 1"/>
                <AssetsActionButton action="authorized" :id="loan.id" v-show="loan.status_number === 1"/>
                <AssetsActionButton action="withdrawal" :id="loan.id" v-show="loan.status_number === 2 && !loan.withdrawal_date && !loan.return_date"/>
                <AssetsActionButton action="return" :id="loan.id" v-show="loan.status_number === 2 && loan.withdrawal_date && !loan.return_date"/>
              </td>
            </tr>
          </tbody>
        </table>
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

let loans = ref([]);
let status = ref([]);
const { $axios } = useNuxtApp(); 
const apiUrl = useRuntimeConfig().public.apiUrl;
const loading = ref(true);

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
  getLoans();
};

const getLoans = async () => {
  try {
    loading.value = true;
    const response = await $axios.get(
      `api/loans?page=${currentPage.value}`
    );
    loans.value = response.data.original.data.data;
    status.value = response.data.original.status_list;
    totalPages.value = Math.round(response.data.original.data.total / response.data.original.data.per_page);
    loading.value = false;
  } catch(error) {
    console.log('error', error);
  };
};

onMounted(() => {
  getLoans();
});

const getPageNumbers = () => {
  const maxPage = Math.min(totalPages.value, currentPage.value + 3);
  const minPage = Math.max(1, currentPage.value - 3);
  return Array.from(
    { length: maxPage - minPage + 1 },
    (_, index) => minPage + index
  );
};
</script>