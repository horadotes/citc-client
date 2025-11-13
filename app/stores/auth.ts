import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
    state: () => ({
        user: null as any,
        token: null as string | null,
        isAuthenticated: false
    }),

    actions: {
        async login(credentials: { email: string; password: string }) {
            const { data, error } = await useFetch('/auth/login', {
                baseURL: useRuntimeConfig().public.apiBase,
                method: 'POST',
                body: credentials
            })

            if (error.value) {
                throw new Error(error.value.data?.message || 'Login failed')
            }

            this.token = data.value.token
            this.user = data.value.user
            this.isAuthenticated = true

            if (process.client) {
                localStorage.setItem('token', this.token!)
            }
        },

        async adminLogin(credentials: { email: string; password: string }) {
            const { data, error } = await useFetch('/auth/admin/login', {
                baseURL: useRuntimeConfig().public.apiBase,
                method: 'POST',
                body: credentials
            })

            if (error.value) {
                throw new Error(error.value.data?.message || 'Admin login failed')
            }

            this.token = data.value.token
            this.user = data.value.user
            this.isAuthenticated = true

            if (process.client) {
                localStorage.setItem('token', this.token!)
            }
        },

        async register(userData: { name: string; email: string; password: string; password_confirmation: string }) {
            const { data, error } = await useFetch('/auth/register', {
                baseURL: useRuntimeConfig().public.apiBase,
                method: 'POST',
                body: userData
            })

            if (error.value) {
                throw new Error(error.value.data?.message || 'Registration failed')
            }

            this.token = data.value.token
            this.user = data.value.user
            this.isAuthenticated = true

            if (process.client) {
                localStorage.setItem('token', this.token!)
            }
        },

        async logout() {
            await useFetch('/auth/logout', {
                baseURL: useRuntimeConfig().public.apiBase,
                method: 'POST',
                headers: this.getAuthHeaders()
            })

            this.user = null
            this.token = null
            this.isAuthenticated = false

            if (process.client) {
                localStorage.removeItem('token')
            }
        },

        async fetchUser() {
            const { data, error } = await useFetch('/auth/user', {
                baseURL: useRuntimeConfig().public.apiBase,
                headers: this.getAuthHeaders()
            })

            if (error.value) {
                this.clearAuth()
                throw error.value
            }

            this.user = data.value.user
            this.isAuthenticated = true
        },

        initializeAuth() {
            if (process.client) {
                const token = localStorage.getItem('token')
                if (token) {
                    this.token = token
                    this.fetchUser()
                }
            }
        },

        clearAuth() {
            this.user = null
            this.token = null
            this.isAuthenticated = false
            if (process.client) {
                localStorage.removeItem('token')
            }
        },

        getAuthHeaders() {
            return {
                Authorization: `Bearer ${this.token}`
            }
        }
    },

    getters: {
        isAdmin: (state) => state.user?.roles?.includes('admin')
    }
})