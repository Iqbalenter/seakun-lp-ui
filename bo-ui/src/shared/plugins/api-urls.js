export default ({ env }, inject) => {
  const hostname = process.client ? window.location.hostname : ''
  const isBraintech = hostname.includes('braintechclub')

  const apiUrls = {
    API_AUTH_URL: isBraintech ? env.BRAINTECH_API_AUTH_URL : env.API_AUTH_URL,
    API_USER_URL: isBraintech ? env.BRAINTECH_API_USER_URL : env.API_USER_URL,
    API_MASTER_URL: isBraintech ? env.BRAINTECH_API_MASTER_URL : env.API_MASTER_URL,
    API_CUSTOMER_URL: isBraintech ? env.BRAINTECH_API_CUSTOMER_URL : env.API_CUSTOMER_URL,
    API_ORDER_URL: isBraintech ? env.BRAINTECH_API_ORDER_URL : env.API_ORDER_URL,
    API_PAYMENT_URL: isBraintech ? env.BRAINTECH_API_PAYMENT_URL : env.API_PAYMENT_URL,
    API_NOTIFICATION_URL: isBraintech ? env.BRAINTECH_API_NOTIFICATION_URL : env.API_NOTIFICATION_URL,
    API_MEDIA_URL: isBraintech ? env.BRAINTECH_API_MEDIA_URL : env.API_MEDIA_URL,
    API_CHAT_URL: isBraintech ? env.BRAINTECH_API_CHAT_URL : env.API_CHAT_URL,
    SOCKET_CHAT_URL: isBraintech ? env.BRAINTECH_SOCKET_CHAT_URL : env.SOCKET_CHAT_URL,
    API_GATEWAY_URL: isBraintech ? env.BRAINTECH_API_GATEWAY_URL : env.API_GATEWAY_URL
    // ...add others as needed
  }

  inject('apiUrls', apiUrls)
}
