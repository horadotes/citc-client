<template>
    <div class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div class="px-4 py-6 sm:px-0">
            <div class="flex justify-between items-center mb-8">
                <h1 class="text-3xl font-bold text-gray-900">My Blog Posts</h1>
                <NuxtLink to="/user/blogs/new"
                    class="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700">
                    Create New Post
                </NuxtLink>
            </div>

            <div v-if="postsStore.userPosts.length === 0" class="text-center py-12">
                <p class="text-gray-500 text-lg">You haven't created any posts yet.</p>
                <NuxtLink to="/user/blogs/new" class="text-indigo-600 hover:text-indigo-500 mt-2 inline-block">
                    Create your first post
                </NuxtLink>
            </div>

            <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <div v-for="post in postsStore.userPosts" :key="post.uuid"
                    class="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                    <div class="flex justify-between items-start mb-2">
                        <h2 class="text-xl font-semibold text-gray-900">{{ post.title }}</h2>
                        <span :class="statusBadgeClass(post.status)" class="px-2 py-1 rounded-full text-xs font-medium">
                            {{ post.status }}
                        </span>
                    </div>
                    <p class="text-gray-600 mb-4 line-clamp-3">{{ post.description }}</p>
                    <div class="flex justify-between items-center text-sm text-gray-500">
                        <span>{{ new Date(post.created_at).toLocaleDateString() }}</span>
                        <div class="space-x-2">
                            <NuxtLink :to="`/user/blogs/${post.uuid}/edit`"
                                class="text-indigo-600 hover:text-indigo-900">
                                Edit
                            </NuxtLink>
                            <button @click="deletePost(post.uuid)" class="text-red-600 hover:text-red-900">
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            </div>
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

onMounted(async () => {
    await postsStore.fetchUserPosts()
})

const statusBadgeClass = (status: any) => {
    const classes = {
        pending: 'bg-yellow-100 text-yellow-800',
        approved: 'bg-green-100 text-green-800',
        disapproved: 'bg-red-100 text-red-800'
    }
    return classes[status] || 'bg-gray-100 text-gray-800'
}

const deletePost = async (uuid: any) => {
    if (confirm('Are you sure you want to delete this post?')) {
        await postsStore.deletePost(uuid)
    }
}
</script>