// import { API_MASTER_URL } from 'shared/constant/api.constant'
import httpRequest from 'helper/http/httpRequest'

class MasterService {
  constructor (ctx) {
    this.ctx = ctx
    this.serviceApi = httpRequest(ctx, ctx.$apiUrls.API_MASTER_URL).serviceApi
  }

  getCategoryBlog (params) {
    return this.serviceApi.get('/user/blog/category', {
      params
    })
  }

  getBlog (params) {
    return this.serviceApi.get('/user/blog', {
      params
    })
  }

  getBlogByUid (uid) {
    return this.serviceApi.get(`/user/blog/${uid}`)
  }

  createBlog (params) {
    return this.serviceApi.post('/user/blog', {
      ...params
    })
  }

  updateBlog (uid, params) {
    return this.serviceApi.patch(`/user/blog/${uid}`, {
      ...params
    })
  }

  submitBlog (uid, params) {
    return this.serviceApi.patch(`/user/blog/${uid}/submit`, {
      ...params
    })
  }

  updateBlogIsActive (uid, params) {
    return this.serviceApi.patch(`/user/blog/${uid}/is-active`, {
      ...params
    })
  }

  updateBlogStatus (uid, params) {
    return this.serviceApi.patch(`/user/blog/${uid}/status`, {
      ...params
    })
  }

  getBlogImage (uid) {
    return this.serviceApi.get(`/user/blog/${uid}/image`)
  }

  createBlogImage (params) {
    return this.serviceApi.post('/user/blog/image', params, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
  }

  setBlogImageThumbnail (uid, imageUid) {
    return this.serviceApi.patch(`/user/blog/${uid}/image/${imageUid}`)
  }

  deleteBlogImage (imageUid) {
    return this.serviceApi.delete(`/user/blog/image/${imageUid}`)
  }
}

export default MasterService
