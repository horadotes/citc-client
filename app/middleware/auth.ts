export default defineNuxtRouteMiddleware((to) => {
    const auth = useAuthStore()

    if (!auth.isAuthenticated) {
        return navigateTo('/login')
    }

    // Regular users can proceed to user routes
})