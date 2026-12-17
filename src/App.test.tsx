import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { SearchDialog } from './App'

describe('SearchDialog', () => {
  it('filters archive sections and closes on request', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()
    render(<SearchDialog open onClose={onClose} />)

    await user.type(screen.getByRole('textbox', { name: 'Search topics' }), 'DNA')
    expect(screen.getByRole('link', { name: /DNA Explorer/ })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Close search' }))
    expect(onClose).toHaveBeenCalledTimes(1)
  })
})
