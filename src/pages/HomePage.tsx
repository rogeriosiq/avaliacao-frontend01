import { useEffect, useMemo, useState } from 'react'
import SearchBar from '../components/SearchBar'
import UserCard from '../components/UserCard'
import RepoList from '../components/RepoList'
import { fetchUser, fetchUserRepos, sortRepos, type RepoSortKey } from '../services/github'
import { useAppContext } from '../state/AppContext'

export default function HomePage() {
	const { queriedUsername, setQueriedUsername } = useAppContext()
	const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
	const [userError, setUserError] = useState<string | null>(null)
	const [user, setUser] = useState<any>(null)
	const [repos, setRepos] = useState<any[]>([])
	const [sort, setSort] = useState<RepoSortKey>('stars-desc')

	useEffect(() => {
		if (!queriedUsername) return
		let cancelled = false
		async function run() {
			try {
				setStatus('loading')
				setUserError(null)
				const [u, r] = await Promise.all([
					fetchUser(queriedUsername),
					fetchUserRepos(queriedUsername),
				])
				if (cancelled) return
				setUser(u)
				setRepos(r)
				setStatus('success')
			} catch (e: any) {
				if (cancelled) return
				setStatus('error')
				setUserError(e?.response?.status === 404 ? 'Usuário não encontrado' : 'Erro ao buscar dados')
			}
		}
		run()
		return () => {
			cancelled = true
		}
	}, [queriedUsername])

	const sortedRepos = useMemo(() => sortRepos(repos, sort), [repos, sort])

	return (
		<div className="space-y-6">
			<SearchBar
				initial={queriedUsername}
				onSearch={(q) => q && setQueriedUsername(q)}
			/>

			{status === 'idle' && (
				<p className="text-sm text-gray-600">Digite um usuário para iniciar.</p>
			)}

			{status === 'loading' && (
				<div className="animate-pulse rounded-md border bg-white p-6 text-sm text-gray-600">
					Carregando...
				</div>
			)}

			{status === 'error' && (
				<div className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700">
					{userError}
				</div>
			)}

			{status === 'success' && user && (
				<>
					<UserCard user={user} />
					{sortedRepos.length === 0 ? (
						<p className="text-sm text-gray-600">Nenhum repositório público.</p>
					) : (
						<RepoList repos={sortedRepos} sort={sort} onChangeSort={setSort} />
					)}
				</>
			)}
		</div>
	)
}


