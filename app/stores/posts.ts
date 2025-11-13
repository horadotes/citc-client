import { defineStore } from 'pinia'

export const usePostsStore = defineStore('posts', {
    state: () => ({
        posts: [] as any[],
        pendingPosts: [] as any[],
        userPosts: [] as any[],
        currentPost: null as any
    }),

    actions: {
        async fetchPosts() {
            const { data } = await useFetch('/posts', {
                baseURL: useRuntimeConfig().public.apiBase
            })
            this.posts = data.value?.data || []
        },

        async fetchPendingPosts() {
            const authStore = useAuthStore()
            const { data } = await useFetch('/admin/pending-posts', {
                baseURL: useRuntimeConfig().public.apiBase,
                headers: authStore.getAuthHeaders()
            })
            this.pendingPosts = data.value?.data || []
        },

        async fetchUserPosts() {
            const authStore = useAuthStore()
            const { data } = await useFetch('/user/my-posts', {
                baseURL: useRuntimeConfig().public.apiBase,
                headers: authStore.getAuthHeaders()
            })
            this.userPosts = data.value?.data || []
        },

        async createPost(postData: { title: string; description: string }) {
            const authStore = useAuthStore()
            const { data } = await useFetch('/user/posts', {
                baseURL: useRuntimeConfig().public.apiBase,
                method: 'POST',
                body: postData,
                headers: authStore.getAuthHeaders()
            })
            this.userPosts.unshift(data.value)
        },

        async updatePostStatus(postUuid: string, status: string) {
            const authStore = useAuthStore()
            const { data } = await useFetch(`/admin/posts/${postUuid}/status`, {
                baseURL: useRuntimeConfig().public.apiBase,
                method: 'PATCH',
                body: { status },
                headers: authStore.getAuthHeaders()
            })

            // Update in pending posts
            const index = this.pendingPosts.findIndex(post => post.uuid === postUuid)
            if (index !== -1) {
                this.pendingPosts.splice(index, 1)
            }

            return data.value
        },

        async fetchPost(uuid: string) {
            const { data } = await useFetch(`/posts/${uuid}`, {
                baseURL: useRuntimeConfig().public.apiBase
            })
            this.currentPost = data.value
        },

        async updatePost(uuid: string, postData: { title: string; description: string }) {
            const authStore = useAuthStore()
            const { data } = await useFetch(`/user/posts/${uuid}`, {
                baseURL: useRuntimeConfig().public.apiBase,
                method: 'PUT',
                body: postData,
                headers: authStore.getAuthHeaders()
            })

            // Update in user posts
            const index = this.userPosts.findIndex(post => post.uuid === uuid)
            if (index !== -1) {
                this.userPosts[index] = data.value
            }

            return data.value
        },

        async deletePost(uuid: string) {
            const authStore = useAuthStore()
            await useFetch(`/user/posts/${uuid}`, {
                baseURL: useRuntimeConfig().public.apiBase,
                method: 'DELETE',
                headers: authStore.getAuthHeaders()
            })

            // Remove from user posts
            this.userPosts = this.userPosts.filter(post => post.uuid !== uuid)
        }
    }
})