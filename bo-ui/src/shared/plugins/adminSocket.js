// plugins/adminSocket.js
export default ({ app }, inject) => {
  const adminSocket = app.$nuxtSocket({
    auth: {
      userToken: app.$cookies.get('ATS'),
      room: 'cs-seakun',
      ownerUid: app.$cookies.get('uid'),
      ownerName: app.$cookies.get('username')
    },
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
    transports: ['websocket', 'polling']
  })

  // Handle socket events
  adminSocket.on('connect', () => {
    console.log('[plugin] Connected to the admin socket')
  })
  adminSocket.on('disconnect', (reason) => {
    console.log('[plugin] disconnect: ', reason)
    // Only manually reconnect for specific reasons, let socket.io handle others
    if (['forced close', 'ping timeout', 'transport close'].some(str => reason.includes(str))) {
      console.log('[plugin] Attempting manual reconnection...')
      setTimeout(() => {
        if (adminSocket.disconnected) {
          adminSocket.connect()
        }
      }, 1000)
    }
  })
  adminSocket.on('reconnect', (attemptNumber) => {
    console.log(`[plugin] Reconnected to the socket server after ${attemptNumber} attempts`)
  })
  adminSocket
    .on('connect_error', (err) => {
      console.log('[plugin] connect_error', err)
    })
  adminSocket
    .on('connect_timeout', () => {
      console.log('[plugin] connect_timeout')
    })
  adminSocket
    .on('reconnect', () => {
      console.log('[plugin] reconnect')
    })
  adminSocket
    .on('reconnecting', () => {
      console.log('[plugin] reconnecting')
    })
  adminSocket
    .on('reconnect_error', () => {
      console.log('[plugin] reconnect_error')
    })
  adminSocket
    .on('reconnect_failed', () => {
      console.log('[plugin] reconnect_failed')
    })
  adminSocket
    .on('connection_status', (msg, cb) => {
      console.log('[plugin] connection_status')
      console.log(msg)
    })

  // Inject the socket instance into the Nuxt context as $adminSocket
  inject('adminSocket', adminSocket)
}
