import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import axios from 'axios'

export default function RepoPage() {
	const params = useParams<{ username: string; repo: string }>()
	const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading')
	const [data, setData] = useState<any | null>(null)
	const [error, setError] = useState<string | null>(null)

	useEffect(() => {
		let cancelled = false
		async function run() {
			try {
				setStatus('loading')
				setError(null)
				const { data } = await axios.get(
					`https://api.github.com/repos/${params.username}/${params.repo}`,
				)
				if (cancelled) return
				setData(data)
				setStatus('success')
			} catch (e: any) {
				if (cancelled) return
				setStatus('error')
				setError('Repositório não encontrado')
			}
		}
		run()
		return () => {
			cancelled = true
		}
	}, [params.username, params.repo])

	if (status === 'loading') return <p>Carregando...</p>
	if (status === 'error')
		return (
			<div className="space-y-4">
				<p className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700">
					{error}
				</p>
				<Link to="/" className="text-indigo-600 hover:underline">
					Voltar
				</Link>
			</div>
		)

	return (
		<div className="space-y-4">
			<Link to="/" className="text-indigo-600 hover:underline">
				← Voltar
			</Link>
			<div className="rounded-lg border bg-white p-6">
				<h1 className="text-xl font-semibold">{data.name}</h1>
				{data.description && (
					<p className="mt-2 text-gray-700">{data.description}</p>
				)}
				<div className="mt-4 flex flex-wrap gap-4 text-sm text-gray-600">
					<span>⭐ {data.stargazers_count}</span>
					{data.language && <span>{data.language}</span>}
				</div>
				<a
					href={data.html_url}
					target="_blank"
					rel="noreferrer"
					className="mt-4 inline-block text-indigo-600 hover:underline"
				>
					Abrir no GitHub
				</a>
			</div>
		</div>
	)
}


