import httpRequest from 'helper/http/httpRequest'

class MasterService {
  constructor (ctx) {
    this.ctx = ctx
    this.serviceApi = httpRequest(ctx, ctx.$apiUrls.API_MASTER_URL).serviceApi
  }

  createFlashSale (payload) {
    return this.serviceApi.post('/user/flash-sale', payload)
  }

  getFlashSaleList (params) {
    return this.serviceApi.get('/user/flash-sale', { params })
  }

  getFlashSaleById (id) {
    return this.serviceApi.get(id)
  }

  getFlashSaleProducts (params) {
    return this.serviceApi.get('/user/flash-sale/variant', { params })
  }

  createFlashSaleProduct (payload) {
    return this.serviceApi.post('/user/flash-sale/variant', payload)
  }

  editFlashSale ({ uid, payload }) {
    return this.serviceApi.patch(`/user/flash-sale/${uid}`, payload)
  }

  getFlashSaleBanners (params) {
    return this.serviceApi.get('/user/flash-sale/banner', { params })
  }

  editBanner ({ uid, payload }) {
    return this.serviceApi.patch(`/user/flash-sale/${uid}/banner`, payload)
  }

  editFlashSaleVariant ({ uid, payload }) {
    return this.serviceApi.patch(`/user/flash-sale/variant/${uid}`, payload)
  }

  getFlashSaleOrders (params) {
    return this.serviceApi.get('/user/flash-sale/order', { params })
  }

  deleteFlashSaleOrder (uid) {
    return this.serviceApi.delete(`/user/flash-sale/order/${uid}`)
  }
}

export default MasterService
