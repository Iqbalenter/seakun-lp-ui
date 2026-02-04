// import { API_NOTIFICATION_URL } from 'shared/constant/api.constant'
import httpRequest from 'helper/http/httpRequest'

class NotificationService {
  constructor (ctx) {
    this.ctx = ctx
    this.serviceApi = httpRequest(ctx, ctx.$apiUrls.API_NOTIFICATION_URL).serviceApi
  }

  sendSingleMessage (params) {
    return this.serviceApi.post('/wablas/single', { ...params })
  }

  sendTemplateMessage (params) {
    return this.serviceApi.post('/wablas/template', { ...params })
  }

  sendWhatsappReminder (params) {
    return this.serviceApi.post('user/reminder/r2 ', params)
  }
}

export default NotificationService
