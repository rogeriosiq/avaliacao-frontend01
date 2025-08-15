import { useState } from 'react'

export default function SearchBar({
	initial,
	onSearch,
}: {
	initial?: string
	onSearch: (query: string) => void
}) {
	const [value, setValue] = useState(initial ?? '')

	function submit(e: React.FormEvent) {
		e.preventDefault()
		onSearch(value.trim())
	}

	return (
		<form onSubmit={submit} className="flex gap-2">
			<input
				value={value}
				onChange={(e) => setValue(e.target.value)}
				placeholder="Buscar usuário do GitHub..."
				className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm outline-none ring-0 focus:border-gray-400 focus:ring-2 focus:ring-indigo-200"
			/>
			<button
				type="submit"
				className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500"
			>
				Buscar
			</button>
		</form>
	)
}


