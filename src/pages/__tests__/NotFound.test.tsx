import { describe, it, expect } from 'vitest'
import { render, screen } from '../../test/utils'
import NotFound from '../NotFound'

describe('NotFound', () => {
  it('says that the page is missing', () => {
    render(<NotFound />)
    expect(screen.getByText('404')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Page not found')
  })

  it('links to the home page and every tool', () => {
    render(<NotFound />)
    expect(screen.getByRole('link', { name: /home page/i })).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: 'Word Counter' })).toHaveAttribute('href', '/word-counter')
    expect(screen.getAllByRole('link')).toHaveLength(7)
  })

  it('tells search engines not to index it', () => {
    render(<NotFound />)
    expect(document.querySelector('meta[name="robots"]')).toHaveAttribute('content', 'noindex')
    expect(document.querySelector('link[rel="canonical"]')).toBeNull()
  })
})
