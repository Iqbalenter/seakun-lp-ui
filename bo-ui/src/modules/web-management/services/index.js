// import { API_MASTER_URL } from 'shared/constant/api.constant'
import httpRequest from 'helper/http/httpRequest'

class MasterService {
  constructor (ctx) {
    this.ctx = ctx
    this.serviceApi = httpRequest(ctx, ctx.$apiUrls.API_MASTER_URL).serviceApi
  }

  getMaintenanceStatus (params) {
    return this.serviceApi.get('/user/maintenance-config', { params })
  }

  editMaintenance ({ uid, payload }) {
    return this.serviceApi.patch(`/user/maintenance-config/${uid}`, { ...payload })
  }

  editPortfolio ({ uid, payload }) {
    return this.serviceApi.patch(`/user/portfolio/${uid}`, { ...payload })
  }

  getPortfolio () {
    return this.serviceApi.get('/user/portfolio')
  }

  getTestimonies () {
    return this.serviceApi.get('/customer/testimony')
  }

  createTestimonial (payload) {
    return this.serviceApi.post('/user/testimony', payload)
  }

  editTestimonial ({ uid, payload }) {
    return this.serviceApi.patch(`/user/testimony/${uid}`, payload)
  }

  editSquance (payload) {
    return this.serviceApi.patch('/user/testimony/sequence', payload)
  }

  deleteTestimony (uid) {
    return this.serviceApi.delete(`/user/testimony/${uid}`)
  }

  addBanner (payload) {
    return this.serviceApi.post('/user/banner', payload)
  }

  getBanner (params) {
    return this.serviceApi.get('/user/banner', { params })
  }

  deleteBanner (uid) {
    return this.serviceApi.delete(`user/banner/${uid}`)
  }

  editBanner ({ uid, payload }) {
    return this.serviceApi.patch(`user/banner/${uid}`, payload)
  }

  editBannerSquance ({ type, payload }) {
    return this.serviceApi.patch(`/user/banner/${type}/sequence`, payload)
  }

  editBannerStatus ({ uid, status }) {
    return this.serviceApi.patch(`/user/banner/${uid}/status`, { isActive: status })
  }

  addSeakunContact (payload) {
    return this.serviceApi.post('/user/seakun-contact', payload)
  }

  getSeakunContact (params) {
    return this.serviceApi.get('/user/seakun-contact', { params })
  }

  editSeakunContact (uid, payload) {
    return this.serviceApi.patch(`user/seakun-contact/${uid}`, payload)
  }
}

export default MasterService
