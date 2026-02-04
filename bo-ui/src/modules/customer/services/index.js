// import { API_CUSTOMER_URL } from 'shared/constant/api.constant'
import httpRequest from 'helper/http/httpRequest'

class CustomerService {
  constructor (ctx) {
    this.ctx = ctx
    this.serviceApi = httpRequest(ctx, ctx.$apiUrls.API_CUSTOMER_URL).serviceApi
    this.orderServiceApi = httpRequest(ctx, ctx.$apiUrls.API_ORDER_URL).serviceApi
  }

  getCustomer (params) {
    return this.serviceApi.get('/user', {
      params
    })
  }

  getCustomerById (uid) {
    return this.serviceApi.get(`/user/${uid}`)
  }

  createCustomer (params) {
    return this.serviceApi.post('/user', {
      ...params
    })
  }

  updateCustomer (uid, params) {
    return this.serviceApi.put(`/user/${uid}/all`, {
      ...params
    })
  }

  updateCustomerEmail (cusUid, emailUid, params) {
    return this.serviceApi.patch(`/user/${cusUid}/email/${emailUid}/all`, {
      ...params
    })
  }

  updateCustomerPhone (cusUid, phoneUid, params) {
    return this.serviceApi.patch(`/user/${cusUid}/phone/${phoneUid}/all`, {
      ...params
    })
  }

  deleteCustomer (uid) {
    return this.serviceApi.patch(`/user/${uid}/status`, {
      isActive: 0
    })
  }

  deleteCustomerEmail (uid) {
    return this.serviceApi.patch(`/user/${uid}/status`, {
      isActive: 0
    })
  }

  deleteCustomerPhone (uid) {
    return this.serviceApi.patch(`/user/${uid}/status`, {
      isActive: 0
    })
  }

  updateOrderMigration (payload) {
    return this.orderServiceApi.put('/user/change-customer', payload)
  }

  // createProvider (params) {
  //   return this.serviceApi.post('/provider', params)
  // }

  // getPackage (params) {
  //   return this.serviceApi.get('/package', {
  //     params
  //   })
  // }
}

export default CustomerService
