// import { API_MEDIA_URL } from 'shared/constant/api.constant'
import httpRequest from 'helper/http/httpRequest'

class MediaService {
  constructor (ctx) {
    this.ctx = ctx
    this.serviceApi = httpRequest(ctx, ctx.$apiUrls.API_MEDIA_URL).serviceApi
  }

  downloadReport (pathFile) {
    return this.serviceApi.get(`/csv/${pathFile}`, { headers: { 'content-type': 'text/csv' } })
  }
}

export default MediaService
