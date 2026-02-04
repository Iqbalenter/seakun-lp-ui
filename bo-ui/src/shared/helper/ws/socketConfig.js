// Centralized socket configuration
export const getSocketConfig = auth => ({
  auth,
  autoConnect: false,
  reconnection: true,
  reconnectionAttempts: 5,
  reconnectionDelay: 1000,
  reconnectionDelayMax: 5000,
  timeout: 20000,
  pingTimeout: 60000,
  pingInterval: 25000,
  upgrade: true,
  rememberUpgrade: true,
  transports: ['websocket', 'polling'],
  forceNew: false,
  multiplex: true
})

export const getAuthConfig = (ctx, room = null) => ({
  userToken: ctx.$cookies.get('ATS'),
  room: room || ctx.roomSocket?.auth?.room,
  ownerUid: ctx.$cookies.get('uid'),
  ownerName: ctx.$cookies.get('username')
})

// Socket event handlers for consistent logging
export const createSocketEventHandlers = (prefix = '[socket]') => ({
  connect: () => console.log(`${prefix} Connected`),
  disconnect: reason => console.log(`${prefix} Disconnected:`, reason),
  connect_error: err => console.error(`${prefix} Connect error:`, err),
  reconnect: attemptNumber => console.log(`${prefix} Reconnected after ${attemptNumber} attempts`),
  reconnecting: () => console.log(`${prefix} Reconnecting...`),
  reconnect_error: () => console.error(`${prefix} Reconnect error`),
  reconnect_failed: () => console.error(`${prefix} Reconnect failed`),
  connection_status: msg => console.log(`${prefix} Connection status:`, msg)
})
