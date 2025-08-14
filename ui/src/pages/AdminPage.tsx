import { useEffect, useState } from 'react'
import { useAuthStore } from '../store/auth'

type User = {
	id: string
	userName: string
	email?: string
	roles?: string[]
}

export default function AdminPage() {
	const { api } = useAuthStore()
	const [users, setUsers] = useState<User[]>([])
	const [userName, setUserName] = useState('')
	const [password, setPassword] = useState('')

	async function load() {
		try {
			const res = await api.get('/admin/all-users')
			setUsers(res.data ?? [])
		} catch {
			setUsers([])
		}
	}

	useEffect(() => { load() }, [])

	async function createAdmin() {
		await api.post('/admin/create-admin-user', { userName, password })
		setUserName('')
		setPassword('')
		await load()
	}

	async function clearCache() {
		await api.get('/admin/clear-app-cache')
	}

	return (
		<div className="space-y-6">
			<h1 className="text-2xl font-semibold">Admin</h1>
			<div className="rounded border bg-white p-4">
				<h2 className="font-medium mb-3">Create Admin User</h2>
				<div className="grid md:grid-cols-3 gap-2">
					<input className="border rounded px-3 py-2" placeholder="Username" value={userName} onChange={e=>setUserName(e.target.value)} />
					<input className="border rounded px-3 py-2" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
					<button onClick={createAdmin} className="rounded bg-blue-600 text-white px-3 py-2">Create</button>
				</div>
			</div>
			<div className="flex items-center gap-3">
				<button onClick={clearCache} className="rounded bg-amber-600 text-white px-3 py-2">Clear App Cache</button>
				<button onClick={load} className="rounded bg-gray-900 text-white px-3 py-2">Refresh Users</button>
			</div>
			<ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
				{users.map(u => (
					<li key={u.id} className="rounded border bg-white p-3">
						<div className="flex items-center justify-between">
							<div>
								<p className="font-medium">{u.userName}</p>
								<p className="text-xs text-gray-600">{u.email}</p>
							</div>
							<div className="text-xs text-gray-600">{u.roles?.join(', ')}</div>
						</div>
					</li>
				))}
			</ul>
		</div>
	)
}