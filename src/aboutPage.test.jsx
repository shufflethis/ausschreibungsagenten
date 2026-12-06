import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import UeberUns from './pages/UeberUns'

describe('Über-uns-Seite', () => {
    it('stellt Ausschreibungsagenten und das vollständige Team vor', () => {
        render(
            <MemoryRouter>
                <UeberUns />
            </MemoryRouter>,
        )

        expect(screen.getByRole('heading', { name: /Menschen für Entscheidungen/ })).toBeInTheDocument()
        expect(screen.getByRole('heading', { name: 'Gorden Wübbe' })).toBeInTheDocument()
        expect(screen.getByRole('heading', { name: 'Tobias Sander' })).toBeInTheDocument()
        expect(screen.getByRole('heading', { name: 'Thilo Jansen' })).toBeInTheDocument()
        expect(screen.getByRole('link', { name: /Agentifizierung kennenlernen/ })).toHaveAttribute(
            'href',
            'https://www.agentifizierung.de/',
        )

        const gordenProfile = within(screen.getByLabelText('Profile von Gorden Wübbe'))
        expect(gordenProfile.getByRole('link', { name: /LinkedIn/ })).toHaveAttribute(
            'href',
            'https://www.linkedin.com/in/wuebbe',
        )
        expect(gordenProfile.getByRole('link', { name: /^X\b/ })).toHaveAttribute('href', 'https://x.com/wuebbe')
        expect(gordenProfile.getByRole('link', { name: /^Agentifizierung\b/ })).toHaveAttribute(
            'href',
            'https://www.agentifizierung.de/',
        )
        expect(gordenProfile.getByRole('link', { name: /geo-tool\.com/ })).toHaveAttribute(
            'href',
            'https://geo-tool.com',
        )
        expect(gordenProfile.getByRole('link', { name: /famefact/ })).toHaveAttribute('href', 'https://famefact.com')
        expect(screen.queryByText(/Slowmad/)).not.toBeInTheDocument()
    })
})
