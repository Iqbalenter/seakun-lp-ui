// import { API_PAYMENT_URL } from 'shared/constant/api.constant'
import httpRequest from 'helper/http/httpRequest'

class PaymentService {
  constructor (ctx) {
    this.ctx = ctx
    this.serviceApi = httpRequest(ctx, ctx.$apiUrls.API_PAYMENT_URL).serviceApi
  }

  createReminderInvoice (params) {
    return this.serviceApi.post('/user/reminder-invoice', { ...params })
  }
}

export default PaymentService
