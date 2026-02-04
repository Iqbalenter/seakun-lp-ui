// import { API_ORDER_URL } from 'shared/constant/api.constant'
import httpRequest from 'helper/http/httpRequest'

class OrderService {
  constructor (ctx) {
    this.ctx = ctx
    this.serviceApi = httpRequest(ctx, ctx.$apiUrls.API_ORDER_URL).serviceApi
  }

  getReminderList (params) {
    return this.serviceApi.get('/user/reminder', {
      params
    })
  }

  editReminderStatus (reminder, reminderUid, params) {
    return this.serviceApi.patch(`/user/reminder/${reminder}/${reminderUid}`, {
      ...params
    })
  }

  sendReminder (type, data) {
    return this.serviceApi.post(`/user/reminder/send/${type}`, {
      ...data
    })
  }

  editReminder ({ reminderType, uid }, payload) {
    return this.serviceApi.patch(
      `/user/reminder/${reminderType}/${uid}`,
      payload
    )
  }
}

export default OrderService
