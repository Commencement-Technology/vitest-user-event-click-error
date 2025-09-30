import { it } from 'vitest'
import { userEvent } from '@vitest/browser/context'

it('upload', async () => {
  const input = document.createElement('input')
  input.type = 'file'
  document.body.appendChild(input)
  input.addEventListener('change', (ev) => {
    console.log('change', (ev.target as HTMLInputElement).files)
  })

  await userEvent.upload(
    input,
    new File(['hello'], 'hello.png', { type: 'image/png' }),
  )
}, 1000)
