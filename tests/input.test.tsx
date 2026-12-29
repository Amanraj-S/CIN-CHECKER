import { afterEach, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { App } from '../src/App'
import { Button } from '../src/components/Button'

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

function setup() {
  render(<App />)
  const input = screen.getByRole('textbox', {
    name: 'Enter IDs',
  }) as HTMLTextAreaElement
  return {
    input,
    edit: (value: string) => fireEvent.change(input, { target: { value } }),
    click: (name: string) =>
      fireEvent.click(screen.getByRole('button', { name })),
    feedback: screen.getByRole('status'),
  }
}

it('focuses empty input and clears stale feedback on edits', () => {
  const { input, edit, click, feedback } = setup()
  edit('   ')
  click('Check IDs')
  expect(document.activeElement).toBe(input)
  expect(feedback.textContent).toContain('at least one')
  edit('aaa-1234')
  expect(feedback.textContent).toBe('')
  click('Check IDs')
  expect(feedback.textContent).toBe('1 valid, 0 invalid.')
  click('Clear')
  expect(input.value).toBe('')
  expect(feedback.textContent).toBe('')
})

it('preserves user text until sample replacement is confirmed', () => {
  const { input, edit, click, feedback } = setup()
  const confirm = vi
    .spyOn(window, 'confirm')
    .mockReturnValueOnce(false)
    .mockReturnValueOnce(true)
  edit('my original list')
  click('Try sample data')
  expect(input.value).toBe('my original list')
  click('Try sample data')
  expect(confirm).toHaveBeenCalledTimes(2)
  click('Check IDs')
  expect(feedback.textContent).toMatch(/3 valid, 1 invalid.*Line 4/)
})

it('retains all text after a rejected batch and recovers', () => {
  const { input, edit, click, feedback } = setup()
  const raw = '?\n'.repeat(10001)
  edit(raw)
  click('Check IDs')
  expect(feedback.textContent).toContain('10,000')
  expect(input.value === raw).toBe(true)
  edit('U00001ZZ2020PTC000001')
  click('Check IDs')
  expect(feedback.textContent).toContain('State code ZZ')
  expect(input.getAttribute('aria-invalid')).toBe('false')
})

it('uses physical line numbers and renders untrusted input as text', () => {
  const { input, edit, click, feedback } = setup()
  edit('AAA-1234\n\n<img src=x>\n')
  click('Check IDs')
  expect(screen.getByText('4 lines')).toBeTruthy()
  expect(feedback.textContent).toContain('Line 3')
  expect(input.value).toContain('<img src=x>')
  expect(document.querySelector('img')).toBeNull()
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
