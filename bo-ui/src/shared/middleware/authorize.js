import { restrictedAdmins } from '../constant/allowed-user'

export default function ({ app, store, redirect, route }) {
  const accesToken = app.$cookies.get('ATS')
  const refreshToken = app.$cookies.get('RTS')

  if (!accesToken || !refreshToken) {
    // guard wich  one that is not exist
    app.$cookies.removeAll()
    return redirect('/auth/signin')
  }

  const email = app.$cookies.get('username')
  // restrictedAdmins are only allowed to access the chat and order pages
  if (email && restrictedAdmins.includes(email)) {
    if (!(route.path === '/' || route.path.startsWith('/chat') || route.path.startsWith('/order') || route.path.startsWith('/auth'))) {
      return redirect('/')
    }
  }
}
