<template>
  <button v-if="action === 'refuse'"
    @click="refuse"
    class=""
  >
    <i class="bi bi-x-circle-fill text-lg text-red-500" title="Recusar Empréstimo"></i>
  </button>
  <button v-else-if="action === 'authorized'"
    @click="authorized"
    class=""
  >
    <i class="bi bi-check-circle-fill text-lg text-green-500" title="Confirmar Empréstimo"></i>
  </button>
  <button v-else-if="action === 'withdrawal'"
    @click="withdrawal"
    class=""
  >
    <div class="rounded-full w-[25px] h-[25px] bg-yellow-300 flex justify-center items-center">
      <i class="bi bi-journal-arrow-down" title="Confirmar retirada do equipamento"></i>
    </div>
  </button>
  <button v-else
    @click="returnEquipament"
    class=""
  >
    <div class="rounded-full w-[25px] h-[25px] bg-blue-600 flex justify-center items-center">
      <i class="bi bi-journal-arrow-up text-white" title="Confirmar devolução do equipamento"></i>
    </div>
  </button>
</template>

<script setup>
const { $axios } = useNuxtApp();
const authStore = useMyAuthStore();
const alert = useAlertStore();

const props = defineProps({
  action: String,
  id: Number | String,
});

const refuse = async () => {
  const payload = {
    id_secretary: authStore.userData.id,
    status: 3
  }
  const response = await $axios.post(`api/loans/${props.id}/authorization`, payload);
  if(response) {
    alert.show('Empréstimo recusado com sucesso!', 'success');
    window.location.reload();
  }
}
const authorized = async () => {
  const payload = {
    id_secretary: authStore.userData.id,
    status: 2
  }
  const response = await $axios.post(`api/loans/${props.id}/authorization`, payload);
  if(response) {
    alert.show('Empréstimo autorizado com sucesso!', 'success');
    window.location.reload();
  }
}
const withdrawal = async () => {
  const response = await $axios.post(`api/loans/${props.id}/withdrawal`);
  if(response) {
    alert.show('Equipamento retirado com sucesso!', 'success');
    window.location.reload();
  }
}
const returnEquipament = async () => {
  const response = await $axios.post(`api/loans/${props.id}/return`);
  if(response) {
    alert.show('Equipamento devolvido com sucesso!', 'success');
    window.location.reload();
  }
}
</script>