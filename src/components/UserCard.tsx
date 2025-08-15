import type { UserSummary } from '../state/AppContext'

export default function UserCard({ user }: { user: UserSummary }) {
	return (
		<div className="flex gap-4 rounded-lg border bg-white p-4">
			<img
				src={user.avatar_url}
				alt={user.login}
				className="h-20 w-20 rounded-full object-cover"
			/>
			<div className="flex-1">
				<div className="flex items-center justify-between">
					<div>
						<h2 className="text-lg font-semibold">{user.name ?? user.login}</h2>
						<p className="text-sm text-gray-500">@{user.login}</p>
					</div>
					<div className="text-sm text-gray-600">
						<span className="mr-4">Seguidores: {user.followers}</span>
						<span>Seguindo: {user.following}</span>
					</div>
				</div>
				{user.bio && <p className="mt-2 text-sm text-gray-700">{user.bio}</p>}
				{user.email && (
					<p className="mt-1 text-sm text-gray-600">Email: {user.email}</p>
				)}
			</div>
		</div>
	)
}


