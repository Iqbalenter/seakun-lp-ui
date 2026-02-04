const MERCH_ORDER_STATUS = {
  REGISTERED: 1,
  PAID: 2,
  ON_PROCESS: 3,
  SHIPPING: 4,
  DELIVERED: 5,
  COMPLETE: 6,
  CANCEL: 7,
  ALL: [1, 2, 3, 4, 5, 6, 7]
}

const getMerchOrderStatusLabel = (status) => {
  switch (status) {
    case MERCH_ORDER_STATUS.REGISTERED:
      return 'Registered'
    case MERCH_ORDER_STATUS.PAID:
      return 'Paid'
    case MERCH_ORDER_STATUS.ON_PROCESS:
      return 'On Process'
    case MERCH_ORDER_STATUS.SHIPPING:
      return 'Shipping'
    case MERCH_ORDER_STATUS.DELIVERED:
      return 'Delivered'
    case MERCH_ORDER_STATUS.COMPLETE:
      return 'Complete'
    case MERCH_ORDER_STATUS.CANCEL:
      return 'Cancel'
    default:
      return ''
  }
}

const COURIER_COMPANY = [
  {
    text: 'JNE',
    value: 'JNE'
  },
  {
    text: 'TIKI',
    value: 'TIKI'
  },
  {
    text: 'POS',
    value: 'POS'
  }
]

const SHIPPING_COMPANY = ['JNE', 'TIKI', 'POS', 'J&T', 'SICEPAT', 'Ninja', 'Wahana', 'ANTERAJA']

export {
  MERCH_ORDER_STATUS,
  COURIER_COMPANY,
  SHIPPING_COMPANY,
  getMerchOrderStatusLabel
}
