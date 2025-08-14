import { useEffect, useState } from 'react'
import { useAuthStore } from '../store/auth'

const sentiments = ['HAPPY','SAD','ANGRY','ANXIOUS'] as const

type Sentiment = typeof sentiments[number]

type JournalEntry = {
	id: string
	title: string
	content: string
	sentiment?: Sentiment
}

export default function JournalsPage() {
	const { api } = useAuthStore()
	const [items, setItems] = useState<JournalEntry[]>([])
	const [loading, setLoading] = useState(true)

	async function load() {
		setLoading(true)
		try {
			const res = await api.get('/journal')
			setItems(res.data ?? [])
		} catch {
			setItems([])
		} finally {
			setLoading(false)
		}
	}

	useEffect(() => { load() }, [])

	async function create(item: Omit<JournalEntry,'id'>) {
		await api.post('/journal', item)
		await load()
	}
	async function update(id: string, item: Partial<JournalEntry>) {
		await api.put(`/journal/id/${id}`, item)
		await load()
	}
	async function remove(id: string) {
		await api.delete(`/journal/id/${id}`)
		await load()
	}

	return (
		<div className="space-y-6">
			<h1 className="text-2xl font-semibold">Your Journals</h1>
			<NewJournalForm onCreate={create} />
			{loading ? (
				<p>Loading...</p>
			) : items.length === 0 ? (
				<p className="text-gray-600">No entries yet. Create your first one.</p>
			) : (
				<ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
					{items.map(item => (
						<li key={item.id} className="rounded border p-4 bg-white">
							<JournalCard item={item} onUpdate={update} onDelete={remove} />
						</li>
					))}
				</ul>
			)}
		</div>
	)
}

function NewJournalForm({ onCreate }: { onCreate: (item: Omit<JournalEntry,'id'>) => Promise<void> }) {
	const [title, setTitle] = useState('')
	const [content, setContent] = useState('')
	const [sentiment, setSentiment] = useState<Sentiment>('HAPPY')
	const [loading, setLoading] = useState(false)

	async function submit(e: React.FormEvent) {
		e.preventDefault()
		setLoading(true)
		await onCreate({ title, content, sentiment })
		setTitle('')
		setContent('')
		setSentiment('HAPPY')
		setLoading(false)
	}

	return (
		<form onSubmit={submit} className="rounded border bg-white p-4 grid md:grid-cols-4 gap-3">
			<input className="border rounded px-3 py-2" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} required />
			<input className="border rounded px-3 py-2 md:col-span-2" placeholder="Content" value={content} onChange={e=>setContent(e.target.value)} />
			<select className="border rounded px-3 py-2" value={sentiment} onChange={e=>setSentiment(e.target.value as Sentiment)}>
				{sentiments.map(s => <option key={s} value={s}>{s}</option>)}
			</select>
			<button disabled={loading} className="md:col-span-4 rounded bg-green-600 text-white px-3 py-2">{loading ? 'Creating...' : 'Create'}</button>
		</form>
	)
}

function JournalCard({ item, onUpdate, onDelete }: { item: JournalEntry, onUpdate: (id: string, item: Partial<JournalEntry>) => Promise<void>, onDelete: (id: string)=>Promise<void> }) {
	const [title, setTitle] = useState(item.title)
	const [content, setContent] = useState(item.content)
	const [sentiment, setSentiment] = useState<Sentiment>(item.sentiment ?? 'HAPPY')
	const [saving, setSaving] = useState(false)
	const [deleting, setDeleting] = useState(false)

	async function save() {
		setSaving(true)
		await onUpdate(item.id, { title, content, sentiment })
		setSaving(false)
	}
	async function remove() {
		setDeleting(true)
		await onDelete(item.id)
		setDeleting(false)
	}

	return (
		<div className="space-y-2">
			<input className="w-full border rounded px-3 py-2" value={title} onChange={e=>setTitle(e.target.value)} />
			<textarea className="w-full border rounded px-3 py-2" rows={3} value={content} onChange={e=>setContent(e.target.value)} />
			<div className="flex items-center gap-2">
				<select className="border rounded px-3 py-2" value={sentiment} onChange={e=>setSentiment(e.target.value as Sentiment)}>
					{sentiments.map(s => <option key={s} value={s}>{s}</option>)}
				</select>
				<button onClick={save} className="rounded bg-blue-600 text-white px-3 py-2" disabled={saving}>{saving ? 'Saving...' : 'Save'}</button>
				<button onClick={remove} className="rounded bg-red-600 text-white px-3 py-2" disabled={deleting}>{deleting ? 'Deleting...' : 'Delete'}</button>
			</div>
		</div>
	)
}