import axios from 'axios'
import type { RepoSummary, UserSummary } from '../state/AppContext'

const api = axios.create({ baseURL: 'https://api.github.com' })

export async function fetchUser(username: string): Promise<UserSummary> {
	const { data } = await api.get(`/users/${encodeURIComponent(username)}`)
	return data as UserSummary
}

export type RepoSortKey = 'stars-desc' | 'stars-asc' | 'name' | 'updated'

export function sortRepos(repos: RepoSummary[], key: RepoSortKey): RepoSummary[] {
	const copy = [...repos]
	switch (key) {
		case 'stars-asc':
			return copy.sort((a, b) => a.stargazers_count - b.stargazers_count)
		case 'name':
			return copy.sort((a, b) => a.name.localeCompare(b.name))
		case 'updated':
			return copy.sort(
				(a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime(),
			)
		case 'stars-desc':
		default:
			return copy.sort((a, b) => b.stargazers_count - a.stargazers_count)
	}
}

export async function fetchUserRepos(username: string): Promise<RepoSummary[]> {
	const { data } = await api.get(`/users/${encodeURIComponent(username)}/repos`, {
		params: { per_page: 100, sort: 'updated', direction: 'desc' },
	})
	return data as RepoSummary[]
}


