import { describe, it, expect } from '@jest/globals'
import { screen, render } from '@testing-library/react-native'

import { App } from '#/app'

describe('Aaa', () => {
  it('...', async () => {
    await render(<App />)

    expect(screen.getByText('Hello, World!')).toBeOnTheScreen()
  })
})
