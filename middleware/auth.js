import { useMyAuthStore } from '~/stores/auth';

export default defineNuxtRouteMiddleware((to, from) => {
    const authStore = useMyAuthStore();
    if(!authStore.loggedIn) {
        return navigateTo('/login')
    }
});