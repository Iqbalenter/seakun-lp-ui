import httpRequest from 'helper/http/httpRequest'
// import { API_MASTER_URL } from 'shared/constant/api.constant'

class MasterService {
  constructor (ctx) {
    this.ctx = ctx
    this.serviceApi = httpRequest(ctx, ctx.$apiUrls.API_MASTER_URL).serviceApi
  }

  getCategories (params) {
    return this.serviceApi.get('user/merchandise/category', { params })
  }

  getSizes (params) {
    return this.serviceApi.get('user/merchandise/size', { params })
  }

  addProduct (data) {
    return this.serviceApi.post('user/merchandise/product', data)
  }

  getProduct (params) {
    return this.serviceApi.get('user/merchandise/product', {
      params
    })
  }

  getProductByUid (uid) {
    return this.serviceApi.get(`user/merchandise/product/${uid}`)
  }

  uploadProductImage (uid, image) {
    return this.serviceApi.post(`user/merchandise/product/${uid}/image`, image, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
  }

  deleteProductImage (uid) {
    return this.serviceApi.delete(`user/merchandise/product/image/${uid}`)
  }

  getProductCategory (params) {
    return this.serviceApi.get('user/merchandise/category', { params })
  }

  editProduct (uid, payload) {
    return this.serviceApi.patch(`user/merchandise/product/${uid}`, payload)
  }

  deleteVariantImage ({ type, uid }) {
    return this.serviceApi.delete(`user/merchandise/product/variant/${uid}/${type}`)
  }

  uploadVariantImage ({ type, uid, image }) {
    return this.serviceApi.post(`user/merchandise/product/variant/${uid}/${type}`, image, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
  }

  editVariantSize (uid, payload) {
    return this.serviceApi.patch(`user/merchandise/product/variant/size/${uid}`, payload)
  }

  createProductVariant (uid, payload) {
    return this.serviceApi.post(`user/merchandise/product/${uid}/variant`, payload, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
  }

  createMerchandiseProduct (payload) {
    return this.serviceApi.post('user/merchandise/product', payload)
  }

  editProductVariant (uid, payload) {
    const endpoint = `user/merchandise/product/variant/${uid}`
    return this.serviceApi.patch(endpoint, payload)
  }
}

export default MasterService
