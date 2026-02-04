// import { API_MASTER_URL } from 'shared/constant/api.constant'
import httpRequest from 'helper/http/httpRequest'

class MasterService {
  constructor (ctx) {
    this.ctx = ctx
    this.serviceApi = httpRequest(ctx, ctx.$apiUrls.API_MASTER_URL).serviceApi
  }

  getReportDeposit (params) {
    return this.serviceApi.get('/user/account/report/deposite/subscription', {
      params
    }, { headers: { 'content-type': 'text/csv' } })
  }
}

export default MasterService
