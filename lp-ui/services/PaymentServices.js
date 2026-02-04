import { API_PAYMENT_URL } from '~/constants/api.constants.js';
import { httpRequest, httpRequestAuth } from '~/helpers/httpRequest.js';

class PaymentServices {
  constructor(ctx) {
    this.ctx = ctx;
    this.serviceApi = httpRequest(ctx, API_PAYMENT_URL).serviceApi;
    this.serviceApiAuth = httpRequestAuth(ctx, API_PAYMENT_URL).serviceApi;
  }

  createInvoice(params) {
    return this.serviceApi.post('/customer/checkout', { ...params });
  }

  createInvoiceRekafin(params) {
    return this.serviceApi.post('/customer/checkout-rekafin', { ...params });
  }

  createPaymentConfirmation(params, header) {
    return this.serviceApi.post('/customer/manual-confirm', params, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  }
  getPaymentResultDetails(paymentUid) {
    return this.serviceApiAuth.get(`/customer/order`, {
      params: { paymentUid },
    });
  }
}

export default PaymentServices;
