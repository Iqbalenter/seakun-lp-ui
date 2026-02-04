// import { API_NOTIFICATION_URL } from 'shared/constant/api.constant'
import httpRequest from 'helper/http/httpRequest'

class NotificationService {
  constructor (ctx) {
    this.ctx = ctx
    this.serviceApi = httpRequest(ctx, ctx.$apiUrls.API_NOTIFICATION_URL).serviceApi
  }

  getTemplateParam () {
    return this.serviceApi.get('/template/param')
  }

  getTemplateList (params) {
    return this.serviceApi.get('/template', {
      params
    })
  }

  addTemplate (params) {
    return this.serviceApi.post('/template', {
      ...params
    })
  }

  editTemplate (uid, params) {
    return this.serviceApi.patch(`/template/${uid}/all`, {
      ...params
    })
  }
}

export default NotificationService
