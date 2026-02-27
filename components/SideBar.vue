<template>
  <aside class="bg-orangePrimary z-20 col-span-1 rounded-r-xl w-[280px] overflow-hidden fixed h-full shadow-2xl ease-in-out duration-500"
  :class="[globals.$state.activeSidebar ? 'left-0' : 'left-[-14rem]']">
    <div v-if="globals.$state.activeSidebar">
        <div @click="redirectAuth()" class="px-10 py-4 bg-white cursor-pointer mb-6">
            <LogoAuth />
        </div>
        <ul class="px-6 text-white font-medium flex flex-col gap-6">
            <SidebarLiSide namePage="auth">
                <p>Painel</p>
            </SidebarLiSide>
            <SidebarLiSide namePage="auth-equipaments">
                <p>Equipamentos</p>
                <!-- <i class="bi bi-caret-down-fill"></i> -->
            </SidebarLiSide>
            <SidebarLiSide namePage="auth-loans"
                v-show="authStore.userData && (authStore.userData.role_id === 1 || authStore.userData.role_id === 2)"
            >
                <p>Listagem de Empréstimos</p>
                <!-- <i class="bi bi-caret-down-fill"></i> -->
            </SidebarLiSide>
            <SidebarLiSide namePage="auth-loans-my_loans">
                <p>Meus Empréstimos</p>
                <!-- <i class="bi bi-caret-down-fill"></i> -->
            </SidebarLiSide>
        </ul>

        <button class="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-5 text-orangePrimary bg-white py-2 px-6 rounded-md font-semibold">
            <p>Sair</p> 
            <i class="bi bi-box-arrow-left"></i>
        </button>
    </div>
    
    <div v-else class="text-end mr-4 text-white text-2xl py-2 cursor-pointer" @click="openSidebar()">
        <i class="bi bi-arrow-bar-right"></i>
    </div>
</aside>
</template>

<script setup>
const globals = useMyGlobalsVariablesStore();
const authStore = useMyAuthStore();
const openSidebar = () => {
    globals.openSidebar();
}
const router = useRouter();
const redirectAuth = () => {
    router.push('/auth');
}


</script>