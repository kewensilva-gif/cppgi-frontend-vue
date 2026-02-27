import axios from 'axios';
import Cookies from 'js-cookie'; // Biblioteca para manipular cookies

export default defineNuxtPlugin((nuxtApp) => {
  const axiosInstance = axios.create({
    baseURL: useRuntimeConfig().public.apiUrl, // Substitua pelo seu URL base
    withCredentials: true, // Incluir cookies de sessão
    headers: {
      common: {
        'X-Requested-With': 'XMLHttpRequest',
        'Authorization': '',
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
    }
  });

  // Adicionar um interceptor para incluir o token CSRF em todas as requisições
  axiosInstance.interceptors.request.use(config => {
    const csrfToken = Cookies.get('XSRF-TOKEN');
    if (csrfToken) {
      config.headers['X-XSRF-TOKEN'] = csrfToken;
    }

    const userToken = Cookies.get('userToken');
    if(userToken) {
      config.headers['Authorization'] = userToken;
    }
    
    return config;
  });

  // Obter o cookie CSRF

  if(Cookies.get('XSRF-TOKEN')) {
    Cookies.remove('XSRF-TOKEN');
  } 

  axiosInstance.get('/sanctum/csrf-cookie').then(response => {
    console.log('CSRF cookie set', response);
  });

  

  nuxtApp.provide('axios', axiosInstance);
});
