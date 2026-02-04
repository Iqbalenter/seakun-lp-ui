import { API_MASTER_URL, API_ORDER_URL } from '~/constants/api.constants.js';
import { httpRequest, httpRequestAuth } from '~/helpers/httpRequest.js';

class MerchandiseServices {
  constructor(ctx) {
    this.ctx = ctx;
    this.serviceApi = httpRequest(ctx, API_MASTER_URL).serviceApi;
    this.serviceApiAuth = httpRequestAuth(ctx, API_ORDER_URL).serviceApi;
  }

  getMerchandise(params) {
    return this.serviceApi.get('/customer/merchandise/product', { params });
  }

  getDetailMerchandise(params) {
    return this.serviceApi.get('/customer/merchandise/product/detail', {
      params,
    });
  }
  getProvince() {
    return this.serviceApiAuth.get('customer/merchandise/rajaongkir/province');
  }
  getCities(params) {
    return this.serviceApiAuth.get('customer/merchandise/rajaongkir/city', {
      params,
    });
  }
  getCost(params) {
    return this.serviceApiAuth.get('customer/merchandise/rajaongkir/cost', {
      params,
    });
  }
  createInvoice(params) {
    return this.serviceApiAuth.post(
      'customer/merchandise/order/invoice',
      { ...params },
      { timeout: 20000 }
    );
  }
  updateDestination(params) {
    return this.serviceApiAuth.patch(
      'customer/merchandise/order/destination',
      { ...params },
      { timeout: 20000 }
    );
  }
  getOrder(params) {
    return this.serviceApiAuth.get('/customer/merchandise/order/checkout', {
      params,
    });
  }
  getOrderDetail(uid) {
    return this.serviceApiAuth.get('/customer/merchandise/order/' + uid);
  }
  completeOrder(uid) {
    return this.serviceApiAuth.patch(
      '/customer/merchandise/order/' + uid + '/complete'
    );
  }

  getOrders(params) {
    return this.serviceApiAuth.get('/customer/merchandise/order', { params });
  }
  createOrder(params) {
    return this.serviceApiAuth.post(
      '/customer/merchandise/order',
      { ...params },
      { timeout: 20000 }
    );
  }
}

export default MerchandiseServices;