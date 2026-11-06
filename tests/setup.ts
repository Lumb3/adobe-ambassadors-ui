import WebSocket from 'ws'
import { vi } from 'vitest'

vi.stubGlobal('WebSocket', WebSocket)