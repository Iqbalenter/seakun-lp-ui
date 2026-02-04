// import { API_NOTIFICATION_URL, API_MEDIA_URL } from 'shared/constant/api.constant'
import httpRequest from 'helper/http/httpRequest'

class NotificationService {
  constructor (ctx) {
    this.ctx = ctx
    this.serviceApi = httpRequest(ctx, ctx.$apiUrls.API_NOTIFICATION_URL).serviceApi
  }

  generateReport (params) {
    return this.serviceApi.get('/report-generator/generate', {
      params
    })
  }

  getReport (params) {
    return this.serviceApi.get('/report-generator', {
      params
    })
  }

  getCSVFile (uids) {
    return this.serviceApi.get(`/report-generator/filter?uid=${uids}`)
  }
}

export default NotificationService
