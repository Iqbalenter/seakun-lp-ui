import { API_MASTER_URL } from '~/constants/api.constants.js';
import { httpRequest, httpRequestAuth } from '~/helpers/httpRequest.js';

class BlogServices {
  constructor(ctx) {
    this.ctx = ctx;
    this.serviceApi = httpRequest(ctx, API_MASTER_URL).serviceApi;
  }

  async getBlog(page,limit) {
    return this.serviceApi.get('/customer/blog', {
      page: page,
      limit: limit,
    });
  }
}

export default BlogServices;
