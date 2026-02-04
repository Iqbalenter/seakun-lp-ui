const PRODUCT_STATUS = {
  REGISTERED: 1,
  ACTIVE: 2,
  INACTIVE: 3
}

const PRODUCT_STATUS_LIST = [
  {
    text: 'Registered',
    value: PRODUCT_STATUS.REGISTERED
  },
  {
    text: 'Active',
    value: PRODUCT_STATUS.ACTIVE
  },
  {
    text: 'Inactive',
    value: PRODUCT_STATUS.INACTIVE
  }
]

const PRODUCT_PROMO_TYPE = {
  BUY1_GET1: 'Buy 1 Get 1',
  RAMEAN: 'Beli ramean/grosir'
}

const PROMO_TYPE_LIST = [
  {
    text: PRODUCT_PROMO_TYPE.BUY1_GET1,
    value: 1
  },
  {
    text: PRODUCT_PROMO_TYPE.RAMEAN,
    value: 2
  }
]

const getProductStatusLabel = (productStatus) => {
  switch (productStatus) {
    case PRODUCT_STATUS.REGISTERED:
      return 'Registered'
    case PRODUCT_STATUS.ACTIVE:
      return 'Active'
    case PRODUCT_STATUS.INACTIVE:
      return 'Inactive'
    default:
      return ''
  }
}

const ORDER_STATUS = {
  WAITING_FOR_FOLLOWUP: 1,
  REGISTERED: 2,
  WAITING_FOR_CONFIRMATION: 3,
  ORDERING: 4,
  SHIPPING: 5,
  COMPLETE: 6,
  CANCEL: 7,
  REFUND: 8
}

const getOrderStatusLabel = (orderStatus) => {
  switch (orderStatus) {
    case ORDER_STATUS.WAITING_FOR_FOLLOWUP:
      return 'Waiting For Follow-up'
    case ORDER_STATUS.REGISTERED:
      return 'Registered'
    case ORDER_STATUS.WAITING_FOR_CONFIRMATION:
      return 'Waiting For Confirmation'
    case ORDER_STATUS.ORDERING:
      return 'Ordering'
    case ORDER_STATUS.SHIPPING:
      return 'Shipping'
    case ORDER_STATUS.COMPLETE:
      return 'Complete'
    case ORDER_STATUS.CANCEL:
      return 'Cancel'
    case ORDER_STATUS.REFUND:
      return 'Refund'
    default:
      return ''
  }
}

export {
  PRODUCT_STATUS,
  PRODUCT_STATUS_LIST,
  PROMO_TYPE_LIST,
  getProductStatusLabel,
  ORDER_STATUS,
  getOrderStatusLabel
}
