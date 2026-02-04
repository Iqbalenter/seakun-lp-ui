const REPORT_TYPE = {
  NEW_ORDER: 1,
  NEW_CLOSING_ORDER: 2,
  ACTIVE_ORDER: 3,
  RETAIN_ORDER: 4,
  CANCEL_ORDER: 5
}

const REPORT_TYPE_LIST = [
  {
    text: 'New Order',
    value: 1
  },
  {
    text: 'New Closing Order',
    value: 2
  },
  {
    text: 'Active Order',
    value: 3
  },
  {
    text: 'Retain Order',
    value: 4
  },
  {
    text: 'Cancel Order',
    value: 5
  }
]

export {
  REPORT_TYPE,
  REPORT_TYPE_LIST
}
