// import { API_ORDER_URL } from 'shared/constant/api.constant'
import httpRequest from 'helper/http/httpRequest'
import moment from 'moment'

class OrderService {
  constructor (ctx) {
    this.ctx = ctx
    this.serviceApi = httpRequest(ctx, ctx.$apiUrls.API_ORDER_URL).serviceApi
  }

  getOrder (params) {
    return this.serviceApi.get('/user/v2', {
      params
    })
  }

  getOrderById (uid) {
    return this.serviceApi.get(`/user/${uid}`)
  }

  updateOrderStatus (uid, payload) {
    return this.serviceApi.patch(`/user/${uid}/status/v2`,
      payload
    )
  }

  updateExtendOrder (uid, payload) {
    return this.serviceApi.patch(`/user/${uid}/extend`,
      payload
    )
  }

  editProfile (uid, payload) {
    return this.serviceApi.patch(`/user/${uid}/profile`, payload)
  }

  updateOrder (
    uid,
    {
      reminderAt,
      expiredAt,
      status,
      accountUid,
      price,
      discount,
      subscriptionDuration,
      packageUid,
      customerUid,
      suffix,
      providerUid,
      popReferralCode,
      paymentCycle,
      paymentTo,
      payment,
      account
    }
  ) {
    return this.serviceApi.put(`/user/${uid}`, {
      reminderAt: moment(reminderAt).unix(),
      expiredAt: moment(expiredAt).unix(),
      status,
      accountUid,
      price,
      discount,
      subscriptionDuration,
      popFile: payment.popFile,
      popReferralCode,
      packageUid,
      customerUid,
      providerUid,
      suffix,
      paymentTo,
      paymentCycle,
      account: {
        ...account,
        email: null
      }
    })
  }

  // assignGroup (orderUid, accountUid, accountGroupUid, accountGroupNetflixUid, profileName, pin) {
  //   return this.serviceApi.patch(`/user/${orderUid}/assign`, {
  //     accountUid, accountGroupUid, accountGroupNetflixUid, profileName, pin
  //   })
  // }
  assignGroup (params) {
    return this.serviceApi.patch(`/user/${params.orderUid}/assign/v2`, params)
  }

  uploadPaymentSlip ({ email, orderUid, customerUid, file }) {
    const formData = new FormData()
    formData.append('email', email)
    formData.append('orderUid', orderUid)
    formData.append('customerUid', customerUid)
    formData.append('file', file)

    return this.serviceApi.post('/user/upload/bukti-bayar', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
  }

  editOrderNotes (orderUid, notes) {
    return this.serviceApi.patch(`/user/${orderUid}/notes`, { notes })
  }

  lockOrder (uid) {
    return this.serviceApi.patch(`/user/${uid}/lock`)
  }

  unlockOrder (uid) {
    return this.serviceApi.patch(`/user/${uid}/unlock`)
  }

  editReminder ({ expiredAt, uid }) {
    const reminderAt = moment(expiredAt).subtract(1, 'week').unix()
    return this.serviceApi.patch(`/user/${uid}/reminder`, {
      reminderAt,
      expiredAt: moment(expiredAt).unix()
    })
  }

  editContact ({ uid, email, phoneNumber }) {
    return this.serviceApi.patch(`/user/${uid}/contact`, {
      email,
      phoneNumber
    })
  }

  updateOrderAssignAccount (params) {
    const { orderUid } = params
    Object.keys(params).forEach((key) => {
      if (params[key] === null) {
        delete params[key]
      }
    })
    return this.serviceApi.patch(`/user/${orderUid}/assign/v2`, params)
  }

  editPackageVariant (payload) {
    return this.serviceApi.patch(`/user/${payload.orderUid}/variant`, payload)
  }

  getTemplateChat (uid) {
    return this.serviceApi.get(`/user/${uid}/template-chat`)
  }

  followUpByOrderId (uid, payload) {
    return this.serviceApi.patch(`/user/${uid}/followup`, payload)
  }

  getOrderAccountGroupHistory (uid) {
    return this.serviceApi.get(`user/${uid}/history/account-group`)
  }
}

export default OrderService
