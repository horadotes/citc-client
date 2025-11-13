<template>
    <div class="max-w-4xl mx-auto py-6 sm:px-6 lg:px-8">
        <div class="px-4 py-6 sm:px-0">
            <div class="mb-8">
                <h1 class="text-3xl font-bold text-gray-900">Edit Post</h1>
            </div>

            <div v-if="!post" class="text-center py-12">
                <p class="text-gray-500">Loading...</p>
            </div>

            <form v-else @submit.prevent="handleSubmit" class="space-y-6 bg-white p-6 rounded-lg shadow-md">
                <div>
                    <label for="title" class="block text-sm font-medium text-gray-700">Title</label>
                    <input id="title" v-model="form.title" type="text" required
                        class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                </div>

                <div>
                    <label for="description" class="block text-sm font-medium text-gray-700">Description</label>
                    <textarea id="description" v-model="form.description" rows="8" required
                        class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"></textarea>
                </div>

                <div class="flex justify-end space-x-4">
                    <NuxtLink to="/user" class="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400">
                        Cancel
                    </NuxtLink>
                    <button type="submit" :disabled="loading"
                        class="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 disabled:opacity-50">
                        {{ loading ? 'Updating...' : 'Update Post' }}
                    </button>
                </div>

                <div v-if="error" class="text-red-600 text-sm">
                    {{ error }}
                </div>

                <div v-if="success" class="text-green-600 bg-green-50 p-4 rounded-md">
                    Post updated successfully!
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

const route = useRoute()
const postsStore = usePostsStore()

const post = ref(null)
const form = reactive({
    title: '',
    description: ''
})
const loading = ref(false)
const error = ref('')
const success = ref(false)

onMounted(async () => {
    await loadPost()
})

const loadPost = async () => {
    const userPost = postsStore.userPosts.find(p => p.uuid === route.params.uuid)
    if (userPost) {
        post.value = userPost
        form.title = userPost.title
        form.description = userPost.description
    } else {
        // If post not in store, fetch it
        await postsStore.fetchUserPosts()
        const refreshedPost = postsStore.userPosts.find(p => p.uuid === route.params.uuid)
        if (refreshedPost) {
            post.value = refreshedPost
            form.title = refreshedPost.title
            form.description = refreshedPost.description
        } else {
            error.value = 'Post not found'
        }
    }
}

const handleSubmit = async () => {
    loading.value = true
    error.value = ''
    success.value = false

    try {
        await postsStore.updatePost(route.params.uuid, form)
        success.value = true

        navigateTo('/user')
    } catch (err: any) {
        error.value = err.message
    } finally {
        loading.value = false
    }
}
</script>