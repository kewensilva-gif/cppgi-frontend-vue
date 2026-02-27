<template>
  <section>
    <header class="mb-8 flex justify-between items-center gap-12">
      <h2 class="text-3xl font-bold text-gray-800">Editar Equipamento</h2>
      <AssetsBackButton />
    </header>
    <form action="" class="flex flex-col gap-4">
      <div class="grid grid-cols-2 gap-4">
        <label for="name">
          Nome:
          <input type="text" name="name" v-model="equipament.name" class="input-style">
        </label>
        <label for="brand">
          Marca:
          <input type="text" name="brand" v-model="equipament.brand" class="input-style">
        </label>
      </div>

      <div class="grid grid-cols-6 gap-4">
        <label for="model" class="col-span-3">
        Modelo:
        <input type="text" name="model" v-model="equipament.model" class="input-style">
        </label>
        <label for="manufacturer_number">
          Número de Fabricação:
          <input type="text" name="manufacturer_number" v-model="equipament.manufacturer_number" class="input-style">
        </label>
        <label for="asset_number">
          Número do Ativo:
          <input type="text" name="asset_number" v-model="equipament.asset_number" class="input-style">
        </label>
        <label for="loaned">
          Status:
          <input type="text" name="loaned" disabled :value="equipament.loaned ? 'Emprestado' : 'Disponível'" class="input-style">
        </label>
      </div>
      
      <label for="description">
        Descrição:
        <textarea name="description" v-model="equipament.description" class="input-style" rows="8"></textarea>
      </label>
      
      <div class="file-upload-container">
        <label class="file-upload-btn">
          <div class="upload-wrapper" :class="{'has-file': image || existingImage}">
            <div v-if="!previewSrc && !existingImage" class="upload-icon">📁</div>
            <div v-if="previewSrc || existingImage" class="preview-image-container">
              <img :src="previewSrc || existingImage" alt="Preview" class="preview-image" />
            </div>
            <div v-if="!previewSrc && !existingImage" class="upload-text">Escolha uma imagem ou arraste-a aqui</div>
            <div v-if="!previewSrc && !existingImage" class="upload-hint">Formatos suportados: JPG e PNG</div>
            <div v-if="previewSrc || existingImage" class="change-image-text">Clique para trocar a imagem</div>
          </div>
          <input 
            type="file" 
            id="file-upload" 
            name="img" 
            accept="image/*" 
            @change="onFileChange" 
            class="hidden-input"
          >
        </label>
        
        <div v-if="image" class="file-preview">
          <div class="file-info">
            <div class="file-icon">🖼️</div>
            <div class="file-details">
              <h3>{{ image.name }}</h3>
              <p>Tamanho: {{ formatFileSize(image.size) }}</p>
            </div>
          </div>
        </div>
      </div>
      
      <button @click.prevent="createEquipament()" class="submit-button">Enviar</button>
    </form>
  </section>
</template>

<script setup>
definePageMeta({
    layout: 'auth',
    middleware: 'auth'
});
const router = useRouter();
const { $axios } = useNuxtApp();

const equipament = reactive({
  name: '',
  description: '',
  brand: '',
  model: '',
  asset_number: '',
  manufacturer_number: '',
  loaned: ''
})

const { $fetchApi } = useNuxtApp()
const globalVariables = useMyGlobalsVariablesStore()
const route = useRoute()

const image = ref(null);
const previewSrc = ref('');
const existingImage = ref('');

// Buscar dados do equipamento, incluindo imagem
if (!globalVariables.equipament || globalVariables.equipament.id !== route.params.id) {
    try {
      const response = await $fetchApi(`/api/equipaments/${route.params.id}`);
      globalVariables.insertEquipament(response);
      equipament.name = response.name;
      equipament.brand = response.brand;
      equipament.model = response.model;
      equipament.asset_number = response.asset_number;
      equipament.manufacturer_number = response.manufacturer_number;
      equipament.loaned = response.loaned;
      equipament.description = response.description;
    
      if (response.image_url) {
        existingImage.value = response.image_url;
      }
    } catch (error) {
      console.error("Erro ao buscar equipamento:", error);
    }
  } else {
    equipament.name = globalVariables.equipament.name;
    equipament.description = globalVariables.equipament.description;
    
    if (globalVariables.equipament.image_url) {
      existingImage.value = globalVariables.equipament.image_url;
    }
  }

const onFileChange = (e) => {
  const file = e.target.files[0];
  if (file) {
    image.value = file;
    
    // Criar preview da imagem
    const reader = new FileReader();
    reader.onload = (e) => {
      previewSrc.value = e.target.result;
    };
    reader.readAsDataURL(file);
  }
}

const formatFileSize = (size) => {
  if (size < 1024) {
    return size + ' bytes';
  } else if (size < 1024 * 1024) {
    return (size / 1024).toFixed(2) + ' KB';
  } else {
    return (size / (1024 * 1024)).toFixed(2) + ' MB';
  }
}

const id = router.currentRoute.value.params.id;

const createEquipament = async () => {
  const formData = new FormData();
  formData.append('name', equipament.name);
  formData.append('brand', equipament.brand);
  formData.append('model', equipament.model);
  formData.append('asset_number', equipament.asset_number);
  formData.append('manufacturer_number', equipament.manufacturer_number);
  // formData.append('loaned', equipament.loaned);
  formData.append('description', equipament.description);

  if (image.value) {
    formData.append('image', image.value);
  }

  try {
    const response = await $axios.post(`/api/equipaments/${id}?_method=PUT`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'X-Requested-With': 'XMLHttpRequest',
        'Accept': 'application/json'
      },
      withCredentials: true
    });
    
    router.push('/auth/equipaments');
  } catch (error) {
    console.error("Erro completo:", error);
    if (error.response) {
      console.error("Dados do erro:", error.response.data);
    }
  }
}
</script>

<style scoped>
.file-upload-container {
  width: 100%;
  margin: 16px 0;
}

.file-upload-btn {
  position: relative;
  z-index: 10;
  display: inline-block;
  cursor: pointer;
  width: 100%;
}

.hidden-input {
  position: absolute;
  top: 0;
  left: 0;
  opacity: 0;
  width: 100%;
  height: 100%;
  cursor: pointer;
}

.upload-wrapper {
  border: 2px dashed #4a90e2;
  border-radius: 8px;
  padding: 40px 20px;
  background-color: #f0f7ff;
  transition: all 0.3s ease;
  text-align: center;
}

.upload-wrapper:hover {
  background-color: #e3f0ff;
  border-color: #2e73cc;
}

.upload-wrapper.has-file {
  padding: 16px;
}

.upload-icon {
  font-size: 40px;
  color: #4a90e2;
  margin-bottom: 10px;
}

.upload-text {
  font-size: 18px;
  color: #4a4a4a;
  margin-bottom: 8px;
}

.upload-hint {
  font-size: 14px;
  color: #777;
}

.preview-image-container {
  width: 100%;
  display: flex;
  justify-content: center;
  margin-bottom: 10px;
}

.preview-image {
  max-width: 100%;
  max-height: 200px;
  border-radius: 4px;
  object-fit: contain;
}

.change-image-text {
  font-size: 14px;
  color: #4a90e2;
  margin-top: 8px;
}

.file-preview {
  margin-top: 12px;
  text-align: left;
  background-color: #f9f9f9;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
}

.file-info {
  display: flex;
  align-items: center;
}

.file-icon {
  font-size: 24px;
  color: #4a90e2;
  margin-right: 15px;
}

.file-details h3 {
  margin: 0 0 5px;
  font-size: 16px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 280px;
}

.file-details p {
  margin: 0;
  font-size: 13px;
  color: #777;
}

.submit-button {
  background-color: #4a90e2;
  color: white;
  border: none;
  border-radius: 6px;
  padding: 10px 16px;
  font-size: 16px;
  cursor: pointer;
  margin-top: 16px;
  transition: background-color 0.3s;
}

.submit-button:hover {
  background-color: #3a7bc8;
}

.input-style {
  border: 1px solid #ddd;
  border-radius: 4px;
  padding: 8px 12px;
  width: 100%;
  margin-bottom: 10px;
  font-size: 16px;
}
</style>