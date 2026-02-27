// composables/useToast.js

import { ref, readonly } from 'vue';

// Estado compartilhado para todas as instâncias
const toasts = ref([]);
const toastIdCounter = ref(0);

/**
 * Composable para notificações toast
 * 
 * Permite exibir mensagens de notificação temporárias para o usuário
 * com diferentes tipos: success, error, info, warning
 */
export const useToast = () => {
  // Adiciona um novo toast à lista
  const addToast = (message, type = 'info', timeout = 5000) => {
    const id = toastIdCounter.value++;
    
    // Adiciona o novo toast ao array
    toasts.value.push({
      id,
      message,
      type,
      timestamp: Date.now()
    });
    
    // Remove o toast após o tempo especificado
    if (timeout !== Infinity) {
      setTimeout(() => {
        removeToast(id);
      }, timeout);
    }
    
    return id;
  };
  
  // Remove um toast pelo ID
  const removeToast = (id) => {
    const index = toasts.value.findIndex(toast => toast.id === id);
    if (index !== -1) {
      toasts.value.splice(index, 1);
    }
  };
  
  // Limpa todos os toasts
  const clearToasts = () => {
    toasts.value = [];
  };
  
  // Métodos auxiliares para diferentes tipos de toast
  const success = (message, timeout = 5000) => addToast(message, 'success', timeout);
  const error = (message, timeout = 5000) => addToast(message, 'error', timeout);
  const info = (message, timeout = 5000) => addToast(message, 'info', timeout);
  const warning = (message, timeout = 5000) => addToast(message, 'warning', timeout);
  
  return {
    // Expõe o array toasts como somente leitura
    toasts: readonly(toasts),
    // Métodos por tipo
    success,
    error,
    info,
    warning,
    // Método genérico
    show: addToast,
    // Métodos de controle
    remove: removeToast,
    clear: clearToasts
  };
};