export default defineNuxtRouteMiddleware((to) => {
    const auth = useAuthStore()

    console.log('🔐 ADMIN MIDDLEWARE TRIGGERED')
    console.log('📍 Target route:', to.path)
    console.log('👤 User:', auth.user)
    console.log('🔑 Is Authenticated:', auth.isAuthenticated)
    console.log('👑 Is Admin:', auth.isAdmin)
    console.log('🎭 User Roles:', auth.user?.roles)

    // First check if user is authenticated
    if (!auth.isAuthenticated) {
        console.log('❌ User not authenticated, redirecting to /login')
        return navigateTo('/login')
    }

    // Then check if user is admin
    if (!auth.isAdmin) {
        console.log('❌ User is not admin, redirecting to /user')
        return navigateTo('/user')
    }

    console.log('✅ User is authenticated admin, allowing access to:', to.path)
    // If both checks pass, user is authenticated admin and can proceed to /admin
})