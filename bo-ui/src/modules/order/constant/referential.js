const ORDER_STATUS = {
  REGISTERED: 1,
  WAITING_FOR_CONFIRMATION: 2,
  ACTIVE: 3,
  PENDING: 4,
  CANCEL: 5,
  REFUND: 6,
  WAITING_FOR_FOLLOWUP: 7,
  ALL: [1, 2, 3, 4, 5, 6, 7]

}
const getOrderStatusLabel = (orderStatus) => {
  switch (orderStatus) {
    case ORDER_STATUS.REGISTERED:
      return 'Registered'
    case ORDER_STATUS.WAITING_FOR_CONFIRMATION:
      return 'Waiting For Confirmation'
    case ORDER_STATUS.ACTIVE:
      return 'Active'
    case ORDER_STATUS.PENDING:
      return 'Pending'
    case ORDER_STATUS.CANCEL:
      return 'Cancel'
    case ORDER_STATUS.WAITING_FOR_FOLLOWUP:
      return 'Waiting For Follow-up'
    default:
      return ''
  }
}

const REMINDER_STATUS = {
  REMINDER_ONE: 'R1',
  REMINDER_TWO: 'R2',
  EXPIRED: 'Expired'
}

const REMINDER_STATUS_LIST = [
  {
    text: REMINDER_STATUS.REMINDER_ONE,
    value: REMINDER_STATUS.REMINDER_ONE
  },
  {
    text: REMINDER_STATUS.REMINDER_TWO,
    value: REMINDER_STATUS.REMINDER_TWO
  }, {
    text: REMINDER_STATUS.REMINDER_TWO,
    value: REMINDER_STATUS.REMINDER_TWO
  }
]

const STATUS_ORDER = [
  {
    text: 'Registered',
    value: 1
  },
  {
    text: 'Waiting For Payment',
    value: 2
  },
  {
    text: 'Active',
    value: 3
  },
  {
    text: 'Pending',
    value: 4
  }

]

const STATUS_ORDER_WAITING_FOR_PAYMENT = [
  {
    text: 'Active',
    value: 3
  },
  {
    text: 'Pending',
    value: 4
  },
  {
    text: 'Waiting For Payment',
    value: 2,
    disabled: true
  }
]

const SUBSCRIBE_DURATION = [
  {
    text: '1 Month',
    value: 1
  },
  {
    text: '3 Month',
    value: 3
  },
  {
    text: '6 Month',
    value: 6
  }
]

const ORDER_STATUS_ACTIVE = 3
export {
  STATUS_ORDER,
  STATUS_ORDER_WAITING_FOR_PAYMENT,
  SUBSCRIBE_DURATION,
  ORDER_STATUS_ACTIVE,
  ORDER_STATUS,
  REMINDER_STATUS,
  REMINDER_STATUS_LIST,
  getOrderStatusLabel
}
