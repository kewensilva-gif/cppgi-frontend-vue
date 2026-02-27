import { parse } from 'cookie'

export default defineNuxtPlugin((nuxtApp) => {
  const fetchApi = async (url: string, options: any = {}) => {
    const headers = useRequestHeaders(['cookie']) || {};

    let userToken: string | undefined;

    if (import.meta.client) {
      const Cookies = await import('js-cookie');
      userToken = Cookies.default.get('userToken');
    } else if (headers.cookie) {
      const parsed = parse(headers.cookie);
      userToken = parsed.userToken;
    }

    return await $fetch(url, {
      baseURL: useRuntimeConfig().public.apiUrl,
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        ...(userToken ? { Authorization: `Bearer ${userToken}` } : {}),
        ...(options?.headers || {}),
      },
      credentials: 'include',
      ...options,
    });
  };

  return {
    provide: {
      fetchApi,
    },
  };
});
