import type { FormEvent } from 'react'
import { useEffect, useState } from 'react'
import { useAuthStore } from '../store/auth'

export default function ProfilePage() {
	const { api, userName: storedUserName, setUserName } = useAuthStore()
	const [userName, setUser] = useState(storedUserName || '')
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const [message, setMessage] = useState<string | null>(null)

	useEffect(() => {
		if (storedUserName) {
			api.get(`/users/${storedUserName}`).then(res => {
				const u = res.data
				setEmail(u.email ?? '')
			})
		}
	}, [api, storedUserName])

	async function onSubmit(e: FormEvent) {
		e.preventDefault()
		await api.put('/users', { userName, password })
		setUserName(userName)
		setPassword('')
		setMessage('Profile updated')
	}

	return (
		<div className="max-w-md">
			<h1 className="text-2xl font-semibold mb-4">Profile</h1>
			<form onSubmit={onSubmit} className="space-y-3">
				<input className="w-full border rounded px-3 py-2" placeholder="Username" value={userName} onChange={e=>setUser(e.target.value)} />
				<input disabled className="w-full border rounded px-3 py-2 opacity-60" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
				<input className="w-full border rounded px-3 py-2" placeholder="New Password (optional)" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
				<button className="rounded bg-blue-600 text-white px-3 py-2">Save</button>
				{message && <p className="text-green-700 text-sm">{message}</p>}
			</form>
		</div>
	)
}