import { create } from 'zustand'
import axios from 'axios'

export type AuthState = {
	token: string | null
	userName: string | null
	setToken: (token: string | null) => void
	setUserName: (userName: string | null) => void
	logout: () => void
	api: ReturnType<typeof axios.create>
}

const api = axios.create({
	baseURL: '/',
})

export const useAuthStore = create<AuthState>((set, get) => {
	api.interceptors.request.use((config) => {
		const token = get().token
		if (token) {
			config.headers = config.headers ?? {}
			config.headers['Authorization'] = `Bearer ${token}`
		}
		return config
	})

	const savedToken = typeof localStorage !== 'undefined' ? localStorage.getItem('token') : null
	const savedUser = typeof localStorage !== 'undefined' ? localStorage.getItem('userName') : null

	return {
		token: savedToken,
		userName: savedUser,
		setToken: (token) => {
			if (token) localStorage.setItem('token', token)
			else localStorage.removeItem('token')
			set({ token })
		},
		setUserName: (userName) => {
			if (userName) localStorage.setItem('userName', userName)
			else localStorage.removeItem('userName')
			set({ userName })
		},
		logout: () => {
			localStorage.removeItem('token')
			localStorage.removeItem('userName')
			set({ token: null, userName: null })
		},
		api,
	}
})