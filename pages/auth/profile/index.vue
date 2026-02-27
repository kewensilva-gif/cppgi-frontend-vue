<template>
  <main>
    <div class="flex w-full justify-end">
      <BackButton />
    </div>
    <section class="min-h-screen py-8">
    <div class="max-w-4xl mx-auto px-4">
      <header class="bg-white rounded-lg shadow-md p-6 mb-6">
        <div class="flex items-center">
          <div class="relative">
            <div v-if="user?.image" class="h-24 w-24 rounded-full overflow-hidden">
              <img :src="user.image" alt="Profile picture" class="h-full w-full object-cover" />
            </div>
            <div v-else class="h-24 w-24 rounded-full bg-blue-500 flex items-center justify-center text-white text-2xl font-bold">
              {{ getUserInitials() }}
            </div>
          </div>
          <div class="ml-6">
            <h1 class="text-2xl font-bold text-gray-800">{{ user?.name }}</h1>
            <p v-if="user?.nickname" class="text-gray-500">@{{ user.nickname }}</p>
            <div class="flex mt-2">
              <span class="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
                {{ getRoleName() }}
              </span>
            </div>
          </div>
        </div>
      </header>

      <section class="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 class="text-xl font-semibold text-gray-800 mb-4">Informações Pessoais</h2>
        
        <div class="grid md:grid-cols-2 gap-6">
          <div>
            <h3 class="text-sm font-medium text-gray-500">Nome Completo</h3>
            <p class="mt-1 text-gray-900">{{ user?.name || 'Não informado' }}</p>
          </div>

          <div>
            <h3 class="text-sm font-medium text-gray-500">Apelido</h3>
            <p class="mt-1 text-gray-900">{{ user?.nickname || 'Não informado' }}</p>
          </div>

          <div>
            <h3 class="text-sm font-medium text-gray-500">E-mail</h3>
            <p class="mt-1 text-gray-900">{{ user?.email || 'Não informado' }}</p>
            <span v-if="user?.email_verified_at" class="inline-flex items-center mt-1 text-xs text-green-600">
              <svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
              </svg>
              Verificado
            </span>
          </div>

          <div>
            <h3 class="text-sm font-medium text-gray-500">Telefone</h3>
            <p class="mt-1 text-gray-900">{{ user?.phone || 'Não informado' }}</p>
          </div>

          <div>
            <h3 class="text-sm font-medium text-gray-500">NIF</h3>
            <p class="mt-1 text-gray-900">{{ formatNif(user?.nif) || 'Não informado' }}</p>
          </div>

          <div>
            <h3 class="text-sm font-medium text-gray-500">Matrícula</h3>
            <p class="mt-1 text-gray-900">{{ user?.matriculation || 'Não informado' }}</p>
          </div>

          <div>
            <h3 class="text-sm font-medium text-gray-500">Status da Conta</h3>
            <p class="mt-1 flex items-center">
              <span v-if="user?.activated" class="inline-flex items-center text-green-600">
                <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                </svg>
                Ativo
              </span>
              <span v-else class="inline-flex items-center text-red-600">
                <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"></path>
                </svg>
                Inativo
              </span>
            </p>
          </div>

          <div>
            <h3 class="text-sm font-medium text-gray-500">Data de Registro</h3>
            <p class="mt-1 text-gray-900">{{ formatDate(user?.created_at) }}</p>
          </div>
        </div>
      </section>

      <section class="bg-white rounded-lg shadow-md p-6">
        <div class="flex flex-col sm:flex-row sm:justify-end gap-4">
          <!-- <button 
            class="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Alterar Senha
          </button> -->
          <NuxtLink :to="{ name: 'auth-profile-edit' }"
            class="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Editar Perfil
          </NuxtLink>
        </div>
      </section>
    </div>
  </section>
  </main>
</template>

<script setup>
definePageMeta({
  layout: 'auth',
  middleware: 'auth'
})

import { ref, computed } from 'vue'
import BackButton from '~/components/assets/BackButton.vue'
import { useMyAuthStore } from '~/stores/auth'

const authStore = useMyAuthStore()
const user = ref(authStore.userData ?? null)

const getUserInitials = () => {
  if (!user.value?.name) return '?'
  return user.value.name
    .split(' ')
    .map(part => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

// Function to get role name
const getRoleName = () => {
  const roleMap = {
    1: 'Administrador',
    2: 'Secretário',
    3: 'Técnico'
  }
  return roleMap[user.value?.role_id] || 'Usuário'
}

// Format NIF with dots and dash
const formatNif = (nif) => {
  if (!nif) return null
  return nif.replace(/^(\d{3})(\d{3})(\d{3})(\d{2})$/, '$1.$2.$3-$4')
}

// Format date to local date format
const formatDate = (dateString) => {
  if (!dateString) return 'Não informado'
  const date = new Date(dateString)
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date)
}
</script>