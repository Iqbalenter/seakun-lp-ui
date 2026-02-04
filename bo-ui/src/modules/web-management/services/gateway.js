import httpRequest from 'helper/http/httpRequest'

class GatewayService {
  constructor (ctx) {
    this.ctx = ctx
    this.serviceApi = httpRequest(ctx, ctx.$apiUrls.API_GATEWAY_URL).serviceApi
    this.authServiceApi = httpRequest(ctx, ctx.$apiUrls.API_AUTH_URL).serviceApi
    this.customerServiceApi = httpRequest(ctx, ctx.$apiUrls.API_CUSTOMER_URL).serviceApi
    this.masterServiceApi = httpRequest(ctx, ctx.$apiUrls.API_MASTER_URL).serviceApi
    this.notificationServiceApi = httpRequest(ctx, ctx.$apiUrls.API_NOTIFICATION_URL).serviceApi
    this.orderServiceApi = httpRequest(ctx, ctx.$apiUrls.API_ORDER_URL).serviceApi
    this.paymentServiceApi = httpRequest(ctx, ctx.$apiUrls.API_PAYMENT_URL).serviceApi
    this.userServiceApi = httpRequest(ctx, ctx.$apiUrls.API_USER_URL).serviceApi
    this.chatServiceApi = httpRequest(ctx, ctx.$apiUrls.API_CHAT_URL).serviceApi
  }

  restartService (payload) {
    return this.serviceApi.post('/restart/service', payload)
  }

  getAuthHealth () {
    return this.authServiceApi.get('/user/health')
  }

  getCustomerHealth () {
    return this.customerServiceApi.get('/user/health')
  }

  getMasterHealth () {
    return this.masterServiceApi.get('/user/health')
  }

  getNotificationHealth () {
    return this.notificationServiceApi.get('/user/health')
  }

  getOrderHealth () {
    return this.orderServiceApi.get('/user/health')
  }

  getPaymentHealth () {
    return this.paymentServiceApi.get('/user/health')
  }

  getUserHealth () {
    return this.userServiceApi.get('/user/health')
  }

  getChatHealth () {
    return this.chatServiceApi.get('/health')
  }
}

export default GatewayService
