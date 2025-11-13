<template>
    <div class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div class="px-4 py-6 sm:px-0">
            <div class="mb-8">
                <h1 class="text-3xl font-bold text-gray-900">Pending Posts for Approval</h1>
                <p class="text-gray-600 mt-2">Review and approve or disapprove user posts.</p>
            </div>

            <div v-if="postsStore.pendingPosts.length === 0" class="text-center py-12">
                <p class="text-gray-500 text-lg">No pending posts for approval.</p>
            </div>

            <div class="space-y-6">
                <div v-for="post in postsStore.pendingPosts" :key="post.uuid"
                    class="bg-white rounded-lg shadow-md p-6 border-l-4 border-yellow-500">
                    <h2 class="text-xl font-semibold text-gray-900 mb-2">{{ post.title }}</h2>
                    <p class="text-gray-600 mb-4">{{ post.description }}</p>
                    <div class="flex justify-between items-center">
                        <div class="text-sm text-gray-500">
                            <span>By: {{ post.user.name }}</span>
                            <span class="ml-4">{{ new Date(post.created_at).toLocaleDateString() }}</span>
                        </div>
                        <div class="space-x-2">
                            <button @click="updateStatus(post.uuid, 'approved')"
                                class="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 text-sm">
                                Approve
                            </button>
                            <button @click="updateStatus(post.uuid, 'disapproved')"
                                class="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 text-sm">
                                Disapprove
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
definePageMeta({
    layout: 'admin',
    middleware: 'admin'
})

const postsStore = usePostsStore()

onMounted(async () => {
    await postsStore.fetchPendingPosts()
    console.log(await postsStore.fetchPendingPosts())
})

const updateStatus = async (postUuid: string, status: string) => {
    await postsStore.updatePostStatus(postUuid, status)
}
</script>