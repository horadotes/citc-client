<template>
    <div class="min-h-screen bg-gray-50">
        <nav class="bg-white shadow-sm border-b">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex justify-between h-16">
                    <div class="flex items-center">
                        <NuxtLink to="/user" class="text-xl font-bold text-gray-900">User Dashboard</NuxtLink>
                    </div>
                    <div class="flex items-center space-x-4">
                        <NuxtLink to="/user" class="text-gray-700 hover:text-gray-900">My Posts</NuxtLink>
                        <NuxtLink to="/user/blogs/new" class="text-gray-700 hover:text-gray-900">Create Post</NuxtLink>
                        <span class="text-gray-700">Welcome, {{ auth.user?.name }}</span>
                        <button @click="logout" class="text-gray-700 hover:text-gray-900">Logout</button>
                    </div>
                </div>
            </div>
        </nav>

        <main>
            <slot />
        </main>
    </div>
</template>

<script setup>
definePageMeta({
    middleware: 'auth'
})

const auth = useAuthStore()
const router = useRouter()

const logout = async () => {
    await auth.logout()
    await router.push('/')
}
</script>