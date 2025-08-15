import { Outlet } from 'react-router-dom'

export default function App() {
	return (
		<div className="min-h-dvh bg-gray-50 text-gray-900">
			<header className="sticky top-0 z-10 border-b bg-white/80 backdrop-blur">
				<div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
					<a href="/" className="text-xl font-semibold tracking-tight">
						GitHub Explorer
					</a>
				</div>
			</header>
			<main className="mx-auto max-w-5xl px-4 py-6">
				<Outlet />
			</main>
			<footer className="border-t bg-white/60">
				<div className="mx-auto max-w-5xl px-4 py-6 text-sm text-gray-500">
					Built with React + Vite
				</div>
			</footer>
		</div>
	)
}
