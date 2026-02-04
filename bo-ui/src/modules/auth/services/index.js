
// import { API_AUTH_URL } from 'shared/constant/api.constant'
import httpRequest from 'helper/http/httpRequest'

// const AuthService = {
//   serviceApi: null,
//   service (ctx) {
//     const { serviceApi } = httpRequest(ctx, API_AUTH_URL)
//     this.serviceApi = serviceApi
//   },
//   login (email, password) {
//     return this.serviceApi.post('/user/in', {
//       email,
//       password
//     })
//   }
// }

class AuthService {
  constructor (ctx) {
    this.ctx = ctx
    this.serviceApi = httpRequest(ctx, ctx.$apiUrls.API_AUTH_URL).serviceApi
  }

  login (username, password) {
    return this.serviceApi.post('/user/sign/in', {
      username,
      password
    })
  }

  logout () {
    return this.serviceApi.get('/user/sign/out')
  }
}

export default AuthService
