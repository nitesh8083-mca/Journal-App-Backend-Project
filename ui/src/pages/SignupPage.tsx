import type { FormEvent } from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/auth'

export default function SignupPage() {
	const navigate = useNavigate()
	const { api } = useAuthStore()
	const [userName, setUser] = useState('')
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const [error, setError] = useState<string | null>(null)
	const [loading, setLoading] = useState(false)

	async function onSubmit(e: FormEvent) {
		e.preventDefault()
		setLoading(true)
		setError(null)
		try {
			await api.post('/public/signup', { userName, email, password })
			navigate('/login')
		} catch (err) {
			setError('Signup failed')
		} finally {
			setLoading(false)
		}
	}

	return (
		<div className="max-w-md mx-auto">
			<h1 className="text-2xl font-semibold mb-4">Signup</h1>
			<form onSubmit={onSubmit} className="space-y-3">
				<input className="w-full border rounded px-3 py-2" placeholder="Username" value={userName} onChange={e => setUser(e.target.value)} required />
				<input className="w-full border rounded px-3 py-2" placeholder="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} />
				<input className="w-full border rounded px-3 py-2" placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
				<button disabled={loading} className="w-full rounded bg-blue-600 text-white px-3 py-2">{loading ? 'Creating account...' : 'Create account'}</button>
				{error && <p className="text-red-600 text-sm">{error}</p>}
			</form>
		</div>
	)
}