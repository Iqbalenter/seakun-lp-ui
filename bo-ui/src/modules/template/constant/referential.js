const ORDER_STATUS = [
  {
    id: 7,
    name: 'Waiting for Follow-up'
  },
  {
    id: 1,
    name: 'Registered'
  },
  {
    id: 2,
    name: 'Waiting for Confirmation'
  },
  {
    id: 3,
    name: 'Active'
  },
  {
    id: 4,
    name: 'Pending'
  },
  {
    id: 5,
    name: 'Cancel'
  },
  {
    id: 6,
    name: 'Refund'
  }
]

const ORDER_STATUS_DETAIL = [
  {
    text: 'Waiting for follow-up',
    value: '7 NONE'
  },
  {
    text: 'Registered',
    value: '1 NONE'
  },
  {
    text: 'Waiting for confirmation',
    value: '2 NONE'
  },
  {
    text: 'Active New',
    value: '3 NONE'
  },
  {
    text: 'Active Extend',
    value: '3 E1'
  },
  {
    text: 'Pending R1',
    value: '4 R1'
  },
  {
    text: 'Pending R2',
    value: '4 R2'
  },
  {
    text: 'Cancel',
    value: '5 NONE'
  },
  {
    text: 'Refund',
    value: '6 NONE'
  }
]

export {
  ORDER_STATUS,
  ORDER_STATUS_DETAIL
}
