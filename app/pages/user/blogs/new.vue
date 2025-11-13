<template>
    <div class="max-w-4xl mx-auto py-6 sm:px-6 lg:px-8">
        <div class="px-4 py-6 sm:px-0">
            <div class="mb-8">
                <h1 class="text-3xl font-bold text-gray-900">Create New Post</h1>
                <p class="text-gray-600 mt-2">Your post will be pending approval by admin.</p>
            </div>

            <form @submit.prevent="handleSubmit" class="space-y-6 bg-white p-6 rounded-lg shadow-md">
                <div>
                    <label for="title" class="block text-sm font-medium text-gray-700">Title</label>
                    <input id="title" v-model="form.title" type="text" required
                        class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                        placeholder="Enter post title">
                </div>

                <div>
                    <label for="description" class="block text-sm font-medium text-gray-700">Description</label>
                    <textarea id="description" v-model="form.description" rows="8" required
                        class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                        placeholder="Write your post content here..."></textarea>
                </div>

                <div class="flex justify-end space-x-4">
                    <NuxtLink to="/user" class="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400">
                        Cancel
                    </NuxtLink>
                    <button type="submit" :disabled="loading"
                        class="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 disabled:opacity-50">
                        {{ loading ? 'Creating...' : 'Create Post' }}
                    </button>
                </div>

                <div v-if="error" class="text-red-600 text-sm">
                    {{ error }}
                </div>

                <div v-if="success" class="text-green-600 bg-green-50 p-4 rounded-md">
                    Post created successfully! It's pending approval by admin.
                </div>
            </form>
        </div>
    </div>
</template>

<script setup lang="ts">
import { usePostsStore } from '~/stores/posts'

definePageMeta({
    layout: 'user',
    middleware: 'auth'
})

const postsStore = usePostsStore()
const router = useRouter()

const form = reactive({
    title: '',
    description: ''
})

const loading = ref(false)
const error = ref('')
const success = ref(false)

const handleSubmit = async () => {
    loading.value = true
    error.value = ''
    success.value = false

    try {
        await postsStore.createPost(form)
        success.value = true
        navigateTo('/user')
    } catch (err: any) {
        error.value = err.message
    } finally {
        loading.value = false
    }
}
</script>