
// import { API_USER_URL } from 'shared/constant/api.constant'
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

class UserServices {
  constructor (ctx) {
    this.ctx = ctx
    this.serviceApi = httpRequest(ctx, ctx.$apiUrls.API_USER_URL).serviceApi
  }

  getUserList (params) {
    return this.serviceApi.get('/user', { params })
  }

  getUserById (uid) {
    return this.serviceApi.get(`/user/${uid}`)
  }

  createUser (params) {
    return this.serviceApi.post('/user', { ...params })
  }

  editUser (uid, params) {
    return this.serviceApi.patch(`/user/${uid}`, { ...params })
  }

  deleteUser (uid) {
    return this.serviceApi.patch(`/user/${uid}/status`, {
      status: 0
    })
  }

  resetLoginAttempt (uid) {
    return this.serviceApi.patch(`/user/${uid}/login-attempt`)
  }

  updateReminderChannel (params) {
    return this.serviceApi.patch('user/reminder-channel', params)
  }
}

export default UserServices
