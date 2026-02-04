// import { API_PAYMENT_URL } from 'shared/constant/api.constant'
import httpRequest from 'helper/http/httpRequest'
// import moment from 'moment'

class PaymentService {
  constructor (ctx) {
    this.ctx = ctx
    this.serviceApi = httpRequest(ctx, ctx.$apiUrls.API_PAYMENT_URL).serviceApi
  }

  getDetailPayment ({ orderUid, paymentCycle }) {
    return this.serviceApi.get(`/user/order/${orderUid}?cycle=${paymentCycle}`)
  }
}

export default PaymentService
