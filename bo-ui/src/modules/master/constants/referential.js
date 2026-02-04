const PAYMENT_TYPE = [
  {
    text: 'ShopeePay',
    value: 9
  },
  {
    text: 'OVO',
    value: 8
  },
  {
    text: 'Dana',
    value: 7
  },
  {
    text: 'Gopay',
    value: 6
  },
  {
    text: 'Jenius',
    value: 5
  },
  {
    text: 'Mandiri',
    value: 4
  },
  {
    text: 'BRI',
    value: 2
  },
  {
    text: 'BCA',
    value: 1
  }
]

const ACCOUNT_STATUS = [
  {
    text: 'Active',
    value: 1
  },
  {
    text: 'InActive',
    value: 2
  },
  {
    text: 'PO',
    value: 3
  },
  {
    text: 'Renewal',
    value: 4
  }
]

const PAYMENT_STATUS = [
  {
    text: 'Paid',
    value: 1
  },
  {
    text: 'Deposit',
    value: 2
  },
  {
    text: 'Due Date (h-7)',
    value: 3
  },
  {
    text: 'To be Checked (h atau h+)',
    value: 4
  }
]

const PAYMENT_HOLDER = [
  {
    text: 'Seakun',
    value: 1
  },
  {
    text: 'User Host',
    value: 0
  }

]

const SEAKUN_PAYMENT = [
  {
    text: 'Seakun',
    value: 1
  },
  {
    text: 'User Host',
    value: 0
  }
]

const PUSH_NOTIFICATION_TEMPLATE = [
  {
    text: 'Credential changes',
    value: {
      slug: 'credential',
      title: 'Perubahan Credential Akun *nameProvider*',

      message: 'Halo kak, mohon maaf dikarenakan ada anggota group yang tidak lanjut, berikut kami informasikan adanya perubahan password pada akun *nameProvider* kakak. Silahkan cek credential terbaru kakak pada detail Orderan Di Aplikasi Seakun yaa',
      GPTMessage: `Halo kak,
Dikarenakan ada anggota grup yang tidak melanjutkan, berikut kami informasikan adanya perubahan password pada akun ChatGPT Plus.
Silakan gunakan informasi berikut untuk login kembali ya:`
    }
  },
  {
    text: 'Group changes',
    value: {
      slug: 'group-changes',
      title: 'Perubahan Grup *nameProvider*',
      message: 'Halo kak, Mohon maaf sebelumnya dikarenakan ada efisiensi grup maka kami menginformasikan bahwa grup *nameProvider* kakak telah kami pindah. Silahkan cek credential terbaru kakak pada detail Orderan Di Aplikasi Seakun yaa.'
    }
  }
]

const SEAKUN_PAYMENT_STATUS = {
  PAID: {
    value: 1,
    label: 'Paid'
  },
  DEPOSIT: {
    value: 2,
    label: 'Deposit'
  },
  DUE_DATE: {
    value: 3,
    label: 'Due Date (H-7 dari pembayaran)'
  },
  TO_BE_CHECKED: {
    value: 4,
    label: 'To Be Checked (H atau H+ dari pembayaran)'
  }
}

export {
  PAYMENT_TYPE,
  ACCOUNT_STATUS,
  PAYMENT_STATUS,
  PAYMENT_HOLDER,
  SEAKUN_PAYMENT,
  SEAKUN_PAYMENT_STATUS,
  PUSH_NOTIFICATION_TEMPLATE
}
