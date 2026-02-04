// import { API_MASTER_URL } from 'shared/constant/api.constant'
import httpRequest from 'helper/http/httpRequest'

class MasterService {
  constructor (ctx) {
    this.ctx = ctx
    this.serviceApi = httpRequest(ctx, ctx.$apiUrls.API_MASTER_URL).serviceApi
  }

  getPackageVariant (packageUid) {
    return this.serviceApi.get(`/customer/package/variant?packageUid=${packageUid}`)
  }

  getPackage (params) {
    return this.serviceApi.get('/user/package', {
      params
    })
  }
}

export default MasterService
