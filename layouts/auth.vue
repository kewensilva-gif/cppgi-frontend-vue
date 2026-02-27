<template>
    <main class="w-full bg-[#d8d7d7] text-gray-800">
        <AssetsAlertMessage />
        <section class="w-full py-3 bg-white mb-3 rounded-b-md flex items-center justify-between px-8 gap-3">
            <button @click="logout()" class="text-center py-3 px-8 bg-[#242221] rounded-md text-white font-medium">
                <i class="bi bi-box-arrow-left"></i> Sair
            </button>
            <NuxtLink to="/">
                Início
            </NuxtLink>
            <NuxtLink :to="{ name: 'auth-profile' }" class="flex justify-center items-center gap-3" v-show="user">
                <img
                v-if="user.image"
                :src="apiUrl + '/storage/' + user.image"
                :alt="user.name"
                class="object-fit h-10 w-10 rounded-full bg-slate-400"
                />
                <div v-else 
                class="h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-bold">
                    {{ getUserInitials() }}
                </div>
                <p>{{ user.name }}</p>
            </NuxtLink>
        </section>
        <div class="w-full flex lg:min-h-[850px]">
            <div>
                <SideBar />
            </div>
            <div @click="closeSidebar()" class="shadow-lg w-full rounded-lg bg-[#f9f9f9] px-7 py-6 ml-16">
                <slot></slot>
            </div>
        </div>
        <p class="text-end p-6">&copy; CLIFQ - Condomínio de Laboratórios Integrados de Física e Química</p>
    </main>
</template>

<script setup>
const authStore = useMyAuthStore();
const globalVariables = useMyGlobalsVariablesStore();
const router = useRouter();
import Cookies from 'js-cookie'; 
const { $axios } = useNuxtApp();
const active = ref(false);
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

const closeSidebar = () => {
    active.value = false;
    globalVariables.closeSidebar();
}

const logout = async () => {
    try {
        await $axios.post('api/logout').then(response => {
            authStore.logout();
            Cookies.remove('laravel_session');
            Cookies.remove('userToken');

            router.push('/');
        });
    } catch(error) {
        console.log(error);
    }

}
</script>

<style>
.sidebar-enter-active, .sidebar-leave-active {
  transition: all 3s ease-in-out;
}
.sidebar-enter, .sidebar-leave-to {
  transform: translateX(-100%);
  opacity: 0;
}
</style>