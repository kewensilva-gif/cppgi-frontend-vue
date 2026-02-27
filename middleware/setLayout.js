export default defineNuxtRouteMiddleware ((route, store) => {
    const authPages = ['/login', '/logout'];

    if(authPages.includes(route.page)) {
        route.meta.layout = 'auth';
    }
})