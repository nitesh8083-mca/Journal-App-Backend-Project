import { useEffect, useState } from 'react'
import { useAuthStore } from '../store/auth'

export default function DashboardPage() {
	const { api, userName } = useAuthStore()
	const [greeting, setGreeting] = useState<string>('')

	useEffect(() => {
		api.get('/users')
			.then(res => setGreeting(res.data as string))
			.catch(() => setGreeting('Welcome'))
	}, [api])

	return (
		<div className="space-y-2">
			<h1 className="text-2xl font-semibold">Hello {userName}</h1>
			<p className="text-gray-600">{greeting}</p>
		</div>
	)
}