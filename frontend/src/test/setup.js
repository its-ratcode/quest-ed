import '@testing-library/jest-dom/vitest'
import { cleanup, configure } from '@testing-library/react'
import { afterEach } from 'vitest'

// How long `findBy…` waits for something to appear. The usual 1 second isn't always enough on
// a busy or slow computer. It's only a limit: tests go on as soon as it's there.
configure({ asyncUtilTimeout: 5000 })

afterEach(() => {
  cleanup()
})
