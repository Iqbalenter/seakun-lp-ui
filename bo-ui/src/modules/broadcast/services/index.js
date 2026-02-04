// import { API_NOTIFICATION_URL } from 'shared/constant/api.constant'
import httpRequest from 'helper/http/httpRequest'

class NotificationService {
  constructor (ctx) {
    this.ctx = ctx
    this.serviceApi = httpRequest(ctx, ctx.$apiUrls.API_NOTIFICATION_URL).serviceApi
  }

  sendBroadcastNotif (params) {
    return this.serviceApi.post('/user/push-notif/broadcast', {
      ...params
    })
  }

  getBroadcastList (params) {
    return this.serviceApi.get('/user/push-notif/broadcast', { params })
  }

  editBroadcastNotif (payload) {
    return this.serviceApi.patch('/user/push-notif/broadcast', payload)
  }

  uploadTweet (payload) {
    return this.serviceApi.post('/user/push-notif/twitter/tweet', payload)
  }
}

export default NotificationService
