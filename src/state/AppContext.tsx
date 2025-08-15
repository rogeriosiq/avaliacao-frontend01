import { createContext, useContext, useMemo, useState } from 'react'

export type ApiStatus = 'idle' | 'loading' | 'success' | 'error'

export interface UserSummary {
	login: string
	name?: string
	avatar_url: string
	followers: number
	following: number
	email?: string | null
	bio?: string | null
}

export interface RepoSummary {
	id: number
	name: string
	full_name: string
	description: string | null
	stargazers_count: number
	language: string | null
	html_url: string
	updated_at: string
}

interface AppState {
	queriedUsername: string
	setQueriedUsername: (username: string) => void
}

const AppContext = createContext<AppState | undefined>(undefined)

export function AppProvider({ children }: { children: React.ReactNode }) {
	const [queriedUsername, setQueriedUsername] = useState('')

	const value = useMemo(
		() => ({ queriedUsername, setQueriedUsername }),
		[queriedUsername],
	)

	return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useAppContext(): AppState {
	const ctx = useContext(AppContext)
	if (!ctx) throw new Error('useAppContext must be used within AppProvider')
	return ctx
}


