import { afterEach, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { DesignPreview } from '../src/DesignPreview'
import { Button } from '../src/components/Button'

afterEach(cleanup)

it('reveals and hides the palette with a labelled disclosure', () => {
  render(<DesignPreview />)
  const toggle = screen.getByRole('button', {
    name: 'Show colours',
    expanded: false,
  })
  expect(screen.queryByRole('list')).toBeNull()
  fireEvent.click(toggle)
  expect(screen.getAllByRole('listitem')).toHaveLength(3)
  fireEvent.click(
    screen.getByRole('button', { name: 'Hide colours', expanded: true }),
  )
  expect(screen.queryByRole('list')).toBeNull()
})

it.each([{ busy: true }, { disabled: true }])(
  'prevents interaction when %o',
  (state) => {
    const click = vi.fn()
    render(
      <Button {...state} onClick={click}>
        Continue
      </Button>,
    )
    const button = screen.getByRole('button', { name: 'Continue' })
    expect(button.getAttribute('type')).toBe('button')
    expect(button.getAttribute('aria-busy')).toBe(String(Boolean(state.busy)))
    fireEvent.click(button)
    expect(click).not.toHaveBeenCalled()
  },
)
