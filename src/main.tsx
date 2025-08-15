import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.tsx'

import { AppProvider } from './state/AppContext.tsx'
import HomePage from './pages/HomePage.tsx'
import RepoPage from './pages/RepoPage.tsx'

const router = createBrowserRouter([
	{
		path: '/',
		element: <App />,
		children: [
			{ index: true, element: <HomePage /> },
			{ path: '/:username/:repo', element: <RepoPage /> },
		],
	},
])

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<AppProvider>
			<RouterProvider router={router} />
		</AppProvider>
	</StrictMode>,
)
