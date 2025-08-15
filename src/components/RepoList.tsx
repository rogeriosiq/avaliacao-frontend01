import { Link } from 'react-router-dom'
import type { RepoSummary } from '../state/AppContext'
import type { RepoSortKey } from '../services/github'

export default function RepoList({
	repos,
	sort,
	onChangeSort,
}: {
	repos: RepoSummary[]
	sort: RepoSortKey
	onChangeSort: (key: RepoSortKey) => void
}) {
	return (
		<div className="mt-4">
			<div className="mb-3 flex items-center justify-between">
				<h3 className="text-base font-semibold">Repositórios Públicos</h3>
				<select
					value={sort}
					onChange={(e) => onChangeSort(e.target.value as RepoSortKey)}
					className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm"
				>
					<option value="stars-desc">Estrelas (desc)</option>
					<option value="stars-asc">Estrelas (asc)</option>
					<option value="name">Nome</option>
					<option value="updated">Atualização</option>
				</select>
			</div>
			<ul className="divide-y rounded-md border bg-white">
				{repos.map((repo) => (
					<li key={repo.id} className="p-4">
						<Link
							to={`/${repo.full_name}`}
							className="block hover:underline"
						>
							<p className="font-medium">{repo.name}</p>
							<p className="text-sm text-gray-600">{repo.description}</p>
						</Link>
						<div className="mt-2 flex flex-wrap gap-4 text-xs text-gray-600">
							<span>⭐ {repo.stargazers_count}</span>
							{repo.language && <span>{repo.language}</span>}
							<span>
								Atualizado em {new Date(repo.updated_at).toLocaleDateString()}
							</span>
						</div>
					</li>
				))}
			</ul>
		</div>
	)
}


