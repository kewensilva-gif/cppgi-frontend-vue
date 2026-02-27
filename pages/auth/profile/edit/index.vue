<template>
  <main>
    <div class="flex w-full justify-end">
      <BackButton />
    </div>
    <section class="container mx-auto px-4 py-8 max-w-4xl">
      <section class="bg-white rounded-lg shadow-md p-6">
        <header class="mb-6">
          <h1 class="text-2xl font-bold text-gray-800">Editar Perfil</h1>
          <p class="text-gray-600">Atualize suas informações pessoais</p>
        </header>
  
        <form @submit.prevent="updateProfile" class="space-y-6">
          <div class="flex flex-col sm:flex-row items-center gap-6 pb-6 border-b border-gray-200">
            <div class="relative">
              <div v-if="previewImage || (user?.image != null && user?.image != undefined)" class="w-24 h-24 rounded-full overflow-hidden bg-gray-100">
                <img 
                  :src="previewImage || (user?.image != null && user?.image != undefined) || '/default-avatar.png'" 
                  alt="Foto de perfil" 
                  class="w-full h-full object-cover"
                />
              </div>
              <div v-else class="w-24 h-24 rounded-full overflow-hidden bg-gray-100 flex items-center justify-center text-gray-400">
                <span class="text-3xl font-medium">{{ getInitials() }}</span>
              </div>
              <button 
                type="button"
                @click="$refs.fileInput.click()" 
                class="absolute bottom-0 right-0 bg-blue-600 text-white p-1 rounded-full hover:bg-blue-700 transition"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </button>
              <input 
                ref="fileInput" 
                type="file" 
                accept="image/*" 
                class="hidden" 
                @change="handleImageChange"
              />
            </div>
            <div>
              <h2 class="text-lg font-medium text-gray-900">Foto de Perfil</h2>
              <p class="text-sm text-gray-500">
                PNG, JPG ou WEBP (Tamanho máximo: 2MB)
              </p>
              <div class="mt-2 flex space-x-2">
                <button 
                  type="button" 
                  @click="$refs.fileInput.click()" 
                  class="px-3 py-1 text-sm font-medium text-blue-600 border border-blue-600 rounded-md hover:bg-blue-50 transition"
                >
                  Alterar
                </button>
                <button 
                  v-if="previewImage || (user?.image != null && user?.image != undefined)" 
                  type="button" 
                  @click="removeImage" 
                  class="px-3 py-1 text-sm font-medium text-red-600 border border-red-600 rounded-md hover:bg-red-50 transition"
                >
                  Remover
                </button>
              </div>
            </div>
          </div>
  
          <fieldset class="space-y-4">
            <legend class="text-lg font-medium text-gray-900 mb-4">Informações Pessoais</legend>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label for="name" class="block text-sm font-medium text-gray-700 mb-1">Nome Completo</label>
                <input 
                  id="name" 
                  v-model="formData.name" 
                  type="text" 
                  required
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              
              <div>
                <label for="nickname" class="block text-sm font-medium text-gray-700 mb-1">Nome de Usuário</label>
                <input 
                  id="nickname" 
                  v-model="formData.nickname" 
                  type="text" 
                  required
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              
              <div>
                <label for="nif" class="block text-sm font-medium text-gray-700 mb-1">CPF</label>
                <input 
                  id="nif" 
                  v-model="formData.nif" 
                  type="text" 
                  disabled
                  class="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md cursor-not-allowed"
                />
                <span class="text-xs text-gray-500">CPF não pode ser alterado</span>
              </div>
              
              <div>
                <label for="matriculation" class="block text-sm font-medium text-gray-700 mb-1">Matrícula</label>
                <input 
                  id="matriculation" 
                  v-model="formData.matriculation" 
                  type="text" 
                  disabled
                  class="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md cursor-not-allowed"
                />
                <span class="text-xs text-gray-500">Matrícula não pode ser alterada</span>
              </div>
            </div>
          </fieldset>
  
          <fieldset class="space-y-4">
            <legend class="text-lg font-medium text-gray-900 mb-4">Informações de Contato</legend>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label for="email" class="block text-sm font-medium text-gray-700 mb-1">E-mail</label>
                <input 
                  id="email" 
                  v-model="formData.email" 
                  type="email" 
                  required
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              
              <div>
                <label for="phone" class="block text-sm font-medium text-gray-700 mb-1">Telefone</label>
                <input 
                  id="phone" 
                  v-model="formData.phone" 
                  type="tel" 
                  required
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
          </fieldset>
  
          <!-- Alterar senha -->
          <!-- <fieldset class="space-y-4">
            <legend class="text-lg font-medium text-gray-900 mb-4">Alterar Senha</legend>
            
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label for="current_password" class="block text-sm font-medium text-gray-700 mb-1">Senha Atual</label>
                <input 
                  id="current_password" 
                  v-model="passwordData.current_password" 
                  type="password" 
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              
              <div>
                <label for="new_password" class="block text-sm font-medium text-gray-700 mb-1">Nova Senha</label>
                <input 
                  id="new_password" 
                  v-model="passwordData.new_password" 
                  type="password"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              
              <div>
                <label for="new_password_confirmation" class="block text-sm font-medium text-gray-700 mb-1">Confirmar Nova Senha</label>
                <input 
                  id="new_password_confirmation" 
                  v-model="passwordData.new_password_confirmation" 
                  type="password"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
          </fieldset> -->
  
          <div class="flex justify-end space-x-3 pt-6 border-t border-gray-200">
            <button
              type="button"
              @click="resetForm"
              class="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              Cancelar
            </button>
            <button
              type="submit"
              class="px-4 py-2 bg-blue-600 rounded-md text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              :disabled="loading"
            >
              <span v-if="loading">Salvando...</span>
              <span v-else>Salvar Alterações</span>
            </button>
          </div>
        </form>
      </section>
    </section>
  </main>
</template>

<script setup>
useHead({
  title: 'Editar Perfil'
});
definePageMeta({
  layout: 'auth',
  middleware: 'auth'
})


const authStore = useMyAuthStore();
const user = ref(null);
const loading = ref(false);
const previewImage = ref(null);
const fileInput = ref(null);

const formData = reactive({
  name: '',
  nickname: '',
  email: '',
  phone: '',
  nif: '',
  matriculation: '',
  image: null
});

// const passwordData = reactive({
//   current_password: '',
//   new_password: '',
//   new_password_confirmation: ''
// });

onMounted(() => {
  user.value = authStore.userData;
  
  if (user.value) {
    formData.name = user.value.name;
    formData.nickname = user.value.nickname;
    formData.email = user.value.email;
    formData.phone = user.value.phone;
    formData.nif = user.value.nif;
    formData.matriculation = user.value.matriculation;
  }
});

const getInitials = () => {
  if (!formData.name) return '';
  
  const names = formData.name.split(' ');
  if (names.length === 1) return names[0].charAt(0).toUpperCase();
  
  return (names[0].charAt(0) + names[names.length - 1].charAt(0)).toUpperCase();
};

const handleImageChange = (event) => {
  const file = event.target.files[0];
  if (!file) return;
  
  // Validar tamanho do arquivo (max 2MB)
  if (file.size > 2 * 1024 * 1024) {
    console.error('A imagem não pode ser maior que 2MB');
    return;
  }
  
  if (!file.type.match('image.*')) {
    console.error('O arquivo deve ser uma imagem');
    return;
  }
  
  const reader = new FileReader();
  reader.onload = (e) => {
    previewImage.value = e.target.result;
  };
  reader.readAsDataURL(file);
  
  formData.image = file;
};

const removeImage = () => {
  previewImage.value = null;
  formData.image = null;
  if (fileInput.value) fileInput.value.value = '';
};

const resetForm = () => {
  if (user.value) {
    formData.name = user.value.name;
    formData.nickname = user.value.nickname;
    formData.email = user.value.email;
    formData.phone = user.value.phone;
  }
  
  // passwordData.current_password = '';
  // passwordData.new_password = '';
  // passwordData.new_password_confirmation = '';
  
  previewImage.value = null;
  formData.image = null;
  if (fileInput.value) fileInput.value.value = '';
};

const updateProfile = async () => {
  try {
    loading.value = true;
    
    const data = new FormData();
    for (const key in formData) {
      if (formData[key] !== null) {
        data.append(key, formData[key]);
      }
    }
    
    // if (passwordData.current_password && passwordData.new_password) {
    //   if (passwordData.new_password !== passwordData.new_password_confirmation) {
    //     console.error('As senhas não coincidem');
    //     loading.value = false;
    //     return;
    //   }
      
    //   data.append('current_password', passwordData.current_password);
    //   data.append('new_password', passwordData.new_password);
    //   data.append('new_password_confirmation', passwordData.new_password_confirmation);
    // }
    
    // Chamar API para atualizar perfil
    // Aqui você usaria uma função do seu authStore ou uma chamada direta à API
    // await authStore.updateProfile(data);
    
    user.value = authStore.userData;
    
    // passwordData.current_password = '';
    // passwordData.new_password = '';
    // passwordData.new_password_confirmation = '';
    
    // toast.success('Perfil atualizado com sucesso');
  } catch (error) {
    console.error('Erro ao atualizar perfil:', error);
    console.error(error.response?.data?.message || 'Erro ao atualizar perfil');
  } finally {
    loading.value = false;
  }
};
</script>