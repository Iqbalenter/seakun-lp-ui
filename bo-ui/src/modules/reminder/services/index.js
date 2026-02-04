// import { API_ORDER_URL } from 'shared/constant/api.constant'
import httpRequest from 'helper/http/httpRequest'

class OrderService {
  constructor (ctx) {
    this.ctx = ctx
    this.serviceApi = httpRequest(ctx, ctx.$apiUrls.API_ORDER_URL).serviceApi
  }

  getReminderList (params) {
    return this.serviceApi.get('/user/payment/recurring', {
      params
    })
  }

  recurringPayment (params) {
    return this.serviceApi.post('/user/payment/recurring', {
      ...params
    })
  }
}

export default OrderService
