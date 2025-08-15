import { render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import App from '../../App'
import HomePage from '../HomePage'
import { AppProvider } from '../../state/AppContext'

function renderWithRouter() {
	const router = createMemoryRouter([
		{ path: '/', element: <App />, children: [{ index: true, element: <HomePage /> }] },
	])
	return render(
		<AppProvider>
			<RouterProvider router={router} />
		</AppProvider>,
	)
}

describe('HomePage', () => {
	it('renders search input', () => {
		renderWithRouter()
		expect(screen.getByPlaceholderText(/buscar usuário do github/i)).toBeInTheDocument()
	})
})


