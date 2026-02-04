// import { API_MEDIA_URL } from 'shared/constant/api.constant'
import httpRequest from 'helper/http/httpRequest'

class MediaService {
  constructor (ctx) {
    this.ctx = ctx
    this.serviceApi = httpRequest(ctx, ctx.$apiUrls.API_MEDIA_URL).serviceApi
  }

  downloadImage (imagePath) {
    return this.serviceApi.get(`/image/${imagePath}`, {
      responseType: 'blob',
      headers: {
        'Content-Type': 'image'

      }
    })
  }
}

export default MediaService
