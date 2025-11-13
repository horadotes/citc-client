<template>
    <div>
        <slot />
    </div>
</template>

<script setup>
const auth = useAuthStore()

onMounted(() => {
    auth.initializeAuth()
})
</script>