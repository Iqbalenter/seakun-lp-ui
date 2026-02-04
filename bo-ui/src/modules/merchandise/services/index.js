import httpRequest from 'helper/http/httpRequest'
// import { API_ORDER_URL } from 'shared/constant/api.constant'

class OrderService {
  constructor (ctx) {
    this.ctx = ctx
    this.serviceApi = httpRequest(ctx, ctx.$apiUrls.API_ORDER_URL).serviceApi
  }

  getOrder (params) {
    return this.serviceApi.get('user/merchandise', {
      params
    })
  }

  updateOrderShipment (uid, params) {
    return this.serviceApi.patch(`user/merchandise/${uid}/shipping`, params, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  }

  updateOrderDelivered (uid, params) {
    return this.serviceApi.patch(`user/merchandise/${uid}/delivered`, { ...params })
  }

  updateOrderStatus (uid, params) {
    return this.serviceApi.patch(`user/merchandise/${uid}/status`, { ...params })
  }
}

export default OrderService
