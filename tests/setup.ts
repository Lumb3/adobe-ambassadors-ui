import { vi } from 'vitest'
// @ts-expect-error `ws` has no declaration file in this project.
import WebSocket from 'ws'

vi.stubGlobal('WebSocket', WebSocket)
