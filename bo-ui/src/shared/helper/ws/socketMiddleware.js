import { removeToken, setToken } from 'helper/utils/tokenAuth'
import axios from 'axios'

const reconnectRoomSocket = (ctx) => {
  if (ctx.roomSocket?.connected) {
    ctx.roomSocket.disconnect()
  }

  ctx.roomSocket = ctx.$nuxtSocket({
    auth: {
      userToken: ctx.$cookies.get('ATS'),
      room: ctx.roomSocket?.auth?.room,
      ownerUid: ctx.$cookies.get('uid'),
      ownerName: ctx.$cookies.get('username')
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

  ctx.roomSocket.connect()
}

const emitSocket = (ctx, event, param) => {
  return new Promise((resolve) => {
    if (!ctx.roomSocket) {
      console.error('[emitSocket] roomSocket tidak tersedia')
      return resolve({ success: false, message: 'Socket tidak tersedia' })
    }

    ctx.roomSocket.emit(event, ...param, (cb) => {
      // console.log(`[emitSocket] response from server '${event}':`, cb)

      if (cb?.status === 401) {
        console.error('[emitSocket] Token expired. Mencoba refresh token...')

        ;(async () => {
          const refreshToken = ctx.$cookies.get('RTS')
          const newTokenData = await fetchRefreshToken(refreshToken, ctx)

          if (newTokenData) {
            setToken(ctx, newTokenData)
            reconnectRoomSocket(ctx)
            // console.info('[emitSocket] Token berhasil direfresh')
          } else {
            removeToken(ctx)
            window.location.replace('/auth/signin')
          }

          resolve(cb)
        })()
      } else {
        resolve(cb)
      }
    })
  })
}
// const emitSocket = (ctx, event, param) => {
//   if (!ctx.roomSocket) {
//     console.error('[emitSocket] roomSocket tidak tersedia')
//     return
//   }

//   ctx.roomSocket.emit(event, ...param, async (cb) => {
//     if (cb?.status === 401) {
//       console.error('[emitSocket] Token expired. Mencoba refresh token...')

//       const refreshToken = ctx.$cookies.get('RTS')
//       const newTokenData = await fetchRefreshToken(refreshToken, ctx)

//       if (newTokenData) {
//         setToken(ctx, newTokenData)

//         reconnectRoomSocket(ctx)

//         // ctx.roomSocket.emit(event, ...param, () => {

// console.error('[emitSocket] Emit ulang berhasil setelah refresh token')
//         // })
//       } else {
// console.error('[emitSocket] Gagal refresh token. Logout paksa.')
//         removeToken(ctx)
//         window.location.replace('/auth/signin')
//       }
//     }
//   })
// }

const fetchRefreshToken = async (refreshToken, ctx) => {
  try {
    const res = await axios.get(ctx.$apiUrls.API_AUTH_URL + '/user/token/refresh', {
      headers: {
        'Access-Control-Requested-Rtoken': refreshToken,
        'Access-Control-Requested-Key': 'DnSBc8qKvyKsryqf8fL1q9WP7'
      }
    })

    return res.data?.data || null
  } catch (error) {
    // console.error('[fetchRefreshToken] Gagal ambil refresh token:', error)
    return null
  }
}

export default emitSocket
