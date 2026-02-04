import { API_MASTER_URL } from '~/constants/api.constants.js';
import { httpRequest, httpRequestAuth } from '~/helpers/httpRequest.js';

class MasterService {
  constructor(ctx) {
    this.ctx = ctx;
    this.serviceApi = httpRequest(ctx, API_MASTER_URL).serviceApi;
    this.serviceApiAuth = httpRequestAuth(ctx, API_MASTER_URL).serviceApi;
  }

  getReferentialOrderStatus() {
    return this.serviceApiAuth.get('/customer/referential/order-status');
  }

  getProvider(params) {
    return this.serviceApi.get('/customer/provider', {
      params,
    });
  }

  getProviderDetail(params) {
    return this.serviceApi.get('/customer/provider/detail', {
      params,
    });
  }

  getProviderCategory(params) {
    return this.serviceApi.get('/customer/provider/category', {
      params,
    });
  }

  getVariantByPackageUid(uid) {
    return this.serviceApi.get(`/customer/package/variant?packageUid=${uid}`);
  }

  createOrder(params) {
    return this.serviceApi.post('/customer', { ...params });
  }

  getSeakunPayment(params) {
    return this.serviceApi.get('/customer/seakun-payment', { params });
  }

  getSeakunPaymentFrom(params) {
    return this.serviceApi.get('/customer/seakun-payment-from', { params });
  }

  getAccountGroups(params) {
    return this.serviceApi.get(`/customer/account`, { params });
  }

  getProductService(params) {
    return this.serviceApi.get('/customer/product/service', {
      params,
    });
  }

  getProducts(params) {
    return this.serviceApi.get('/customer/product', { params });
  }

  getProductByUid(uid) {
    return this.serviceApi.get(`/customer/product/detail?productUID=${uid}`);
  }

  createProduct(params) {
    return this.serviceApi.post('/customer/product', {
      ...params,
    });
  }

  uploadPhotos(params) {
    return this.serviceApi.post('/customer/product/photos', params, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  }

  getDonations(params) {
    return this.serviceApi.get('/customer/donation', { params });
  }

  addDonation(params) {
    return this.serviceApiAuth.post('/customer/donation', params);
  }

  retryDonationPayment(id) {
    return this.serviceApiAuth.post(`/customer/donation/${id}/retry`);
  }

  getBlogs(params) {
    return this.serviceApi.get('/customer/blog', { params });
  }

  getCategoryBlog() {
    return this.serviceApi.get('/customer/blog/category');
  }

  getBlogByUid(params) {
    return this.serviceApi.get('/customer/blog/detail', { params });
  }

  addWishlist(params) {
    return this.serviceApiAuth.post('/customer/wishlist', params);
  }
  sendNetflixDonation(params) {
    return this.serviceApi.post('/customer/donation/netflix', params);
  }
  retryNetflixDonation(uid) {
    return this.serviceApi.post('/customer/donation/netflix/retry', {
      donationUid: uid,
    });
  }
  getMaintenanceStatus(params) {
    return this.serviceApi.get('/customer/maintenance-config', { params });
  }
  getSeakunPortfolio() {
    return this.serviceApi.get('/customer/portfolio');
  }
  getSeakunTestimonies() {
    return this.serviceApi.get('/customer/testimony');
  }
  getSeakunBanner(type) {
    return this.serviceApi.get(`/customer/banner?type=${type}`);
  }
  getContact(params) {
    return this.serviceApi.get('/customer/seakun-contact', { params });
  }
  getFlashSaleData(params) {
    return this.serviceApi.get('/customer/flash-sale', { params });
  }
  getFlashSaleVariant(params) {
    return this.serviceApi.get('/customer/flash-sale/variant', { params });
  }
  getFlashSaleBanner(params) {
    return this.serviceApi.get('customer/flash-sale/banner', { params });
  }
}

export default MasterService;
