import httpRequest from 'helper/http/httpRequest'
import moment from 'moment'
// import { API_MASTER_URL } from 'shared/constant/api.constant'

class MasterService {
  constructor (ctx) {
    this.ctx = ctx
    this.serviceApi = httpRequest(ctx, ctx.$apiUrls.API_MASTER_URL).serviceApi
    this.notifApi = httpRequest(ctx, ctx.$apiUrls.API_NOTIFICATION_URL).serviceApi
  }

  getProvider (params) {
    return this.serviceApi.get('user/provider', {
      params
    })
  }

  getProviderById (uid) {
    return this.serviceApi.get(`user/provider/${uid}`)
  }

  createProvider (params) {
    return this.serviceApi.post('user/provider', { ...params, fileIcon: 'sadasdas' })
  }

  updateProvider (uid, params) {
    return this.serviceApi.patch(`user/provider/${uid}/all`, { ...params, fileIcon: 'sadasdas' })
  }

  deleteProvider (uid) {
    return this.serviceApi.patch(`user/provider/${uid}/status`, {
      isActive: 0
    })
  }

  getPackage (params) {
    return this.serviceApi.get('/user/package', {
      params
    })
  }

  getPackageById (uid) {
    return this.serviceApi.get(`/user/package/${uid}`)
  }

  createPackage (params) {
    return this.serviceApi.post('/user/package', {
      ...params
    })
  }

  createNotification (uid, params) {
    return this.serviceApi.post(`user/account/${uid}/push-notif`, { ...params })
  }

  updatePackage (uid, params) {
    return this.serviceApi.patch(`/user/package/${uid}/all`, { ...params })
  }

  deletePackage (uid) {
    return this.serviceApi.patch(`/user/package/${uid}/status`, {
      isActive: 0
    })
  }

  editPackageStatus (uid, params) {
    return this.serviceApi.patch(`/user/package/${uid}/status`, { ...params })
  }

  getAccount (params) {
    return this.serviceApi.get('/user/account', {
      params
    })
  }

  getAccountById (uid) {
    return this.serviceApi.get(`/user/account/${uid}`)
  }

  createAccount ({ providerUid, packageUid, seakunEmailUid, group, isHost, startAt, paymentAt, payment, password, netflix, spotify, disney, status, notes, hbo, zoom, duolingo, tiktokMusic, primeVideo, catchplay, strava, kahootOne }) {
    let paramProvider
    if (netflix.pinAdmin) {
      paramProvider = { netflix }
    }

    if (disney.phoneNumber) {
      paramProvider = { disney }
    }

    if (spotify.invitationLink) {
      paramProvider = { spotify }
    }

    if (hbo.pinHbo) {
      paramProvider = { hbo }
    }

    if (zoom.linkZoom) {
      paramProvider = { zoom }
    }

    if (duolingo.linkDuolingo) {
      paramProvider = { duolingo }
    }
    if (tiktokMusic.invitationLink) {
      paramProvider = { tiktokMusic }
    }

    if (primeVideo.profileAdmin) {
      paramProvider = { primeVideo }
    }

    if (strava.phoneNumber) {
      paramProvider = { strava }
    }

    if (catchplay.linkInvitation) {
      paramProvider = { catchplay }
    }
    if (kahootOne.linkInvitation) {
      paramProvider = { kahootOne }
    }

    return this.serviceApi.post('/user/account', {
      providerUid,
      packageUid,
      seakunEmailUid,
      password,
      group: parseInt(group),
      startAt: moment(startAt).unix(),
      paymentAt: moment(paymentAt).unix(),
      payment,
      status,
      notes,
      isHost,
      ...paramProvider
    })
  }

  addAccountGroup (params) {
    return this.serviceApi.post('/user/account/group', {
      ...params
    })
  }

  updateAccount (uid, { providerUid, password, seakunEmailUid, group, startAt, paymentAt, payment, isHost, isHostChange, status, notes, netflix, spotify, disney, hbo, zoom, duolingo, tiktokMusic, primeVideo, catchplay, strava, kahootOne, packageUid }) {
    const validSpotify = spotify.invitationLink ? spotify : undefined
    const validNetflix = netflix.pinAdmin ? netflix : undefined
    const validDisney = disney.phoneNumber ? disney : undefined
    const validHbo = hbo.pinHbo ? hbo : undefined
    const validZoom = zoom.linkZoom ? zoom : undefined
    const validDuolingo = duolingo.linkDuolingo ? duolingo : undefined
    const validTiktokMusic = tiktokMusic.invitationLink ? tiktokMusic : undefined
    const validPrimeVideo = primeVideo.profileAdmin ? primeVideo : undefined
    const validCatchplay = catchplay.linkInvitation ? catchplay : undefined
    const validStrava = strava.phoneNumber ? strava : undefined
    const validKahootOne = kahootOne.linkInvitation ? kahootOne : undefined
    const validPackageUid = packageUid || undefined

    return this.serviceApi.patch(`/user/account/${uid}`, {
      uid,
      providerUid,
      seakunEmailUid,
      group: parseInt(group),
      startAt: moment(startAt).unix(),
      paymentAt: moment(paymentAt).unix(),
      payment,
      status,
      isHost,
      isHostChange,
      password,
      notes,
      spotify: validSpotify,
      netflix: validNetflix,
      disney: validDisney,
      hbo: validHbo,
      zoom: validZoom,
      duolingo: validDuolingo,
      tiktokMusic: validTiktokMusic,
      primeVideo: validPrimeVideo,
      catchplay: validCatchplay,
      strava: validStrava,
      kahootOne: validKahootOne,
      packageUid: validPackageUid
    })
  }

  getLatestGroup (providerUid) {
    return this.serviceApi.get(`user/account/provider/${providerUid}/latest`)
  }

  deleteAccount (uid) {
    return this.serviceApi.patch(`user/account/${uid}/status`, {
      status: 2
    })
  }

  getMemberByAccountUid (accountUid) {
    return this.serviceApi.get(`/user/account/${accountUid}/group`)
  }

  getMemberHistoryByAccountUid (accountUid, { page, limit }) {
    return this.serviceApi.get(`/user/account/${accountUid}/group/history?page=${page}&limit=${limit}`)
  }

  removeGroupMemberByOrderUid (accountUid, groupUid, orderUid) {
    return this.serviceApi.patch(`user/account/${accountUid}/group/${groupUid}/remove`, { orderUid })
  }

  getMemberGroupDetail (accountUid, accountGroupUid) {
    return this.serviceApi.get(`/user/account/${accountUid}/group/${accountGroupUid}`)
  }

  getPaymentBankSeakun (page, limit, keyword) {
    return this.serviceApi.get(`/user/seakun-payment?page=${page}&limit=${limit}&keyword=${keyword}`)
  }

  updateAccountMember (accountUid, accountGroupUid, params) {
    if (params.netflix) {
      return this.serviceApi.patch(`/user/account/${accountUid}/group/${accountGroupUid}/netflix`, params)
    }

    if (params.spotify) {
      return this.serviceApi.patch(`/user/account/${accountUid}/group/${accountGroupUid}/spotify`, params)
    }
  }

  getAvailableAccountByProvider (providerUid, page, isHost, attribute) {
    return this.serviceApi.get(`/user/account/provider/${providerUid}/available?page=${page}&type=${isHost === 1 ? 'host' : 'reg'}&attribute=${attribute}`)
  }

  getEmail (params) {
    return this.serviceApi.get('/seakun-email', {
      params
    })
  }

  getEmailAvailable (params) {
    return this.serviceApi.get('/seakun-email/available', {
      params
    })
  }

  getEmailById (uid) {
    return this.serviceApi.get(`/seakun-email/${uid}`)
  }

  createEmail (params) {
    return this.serviceApi.post('/seakun-email', {
      ...params
    })
  }

  updateEmail (uid, params) {
    return this.serviceApi.patch(`/seakun-email/${uid}`, {
      ...params
    })
  }

  deleteEmail (uid) {
    return this.serviceApi.patch(`/seakun-email/${uid}/status`, {
      status: 2
    })
  }

  getVoucher (params) {
    return this.serviceApi.get('/user/voucher', {
      params
    })
  }

  getVoucherById (uid) {
    return this.serviceApi.get(`/user/voucher/${uid}`)
  }

  createVoucher (params) {
    return this.serviceApi.post('/user/voucher', {
      ...params
    })
  }

  updateVoucher (uid, params) {
    return this.serviceApi.patch(`/user/voucher/${uid}/all`, {
      ...params
    })
  }

  deleteVoucher (uid) {
    return this.serviceApi.patch(`/user/voucher/${uid}/status`, {
      isActive: 0
    })
  }

  getPayment (params) {
    return this.serviceApi.get('/user/seakun-payment', {
      params
    })
  }

  getSeakunPaymentFrom (params) {
    return this.serviceApi.get('/user/seakun-payment-from', { params })
  }

  getPaymentById (uid) {
    return this.serviceApi.get(`/user/seakun-payment/${uid}`)
  }

  createPayment (params) {
    return this.serviceApi.post('/user/seakun-payment', {
      ...params
    })
  }

  updatePayment (uid, params) {
    return this.serviceApi.patch(`/user/seakun-payment/${uid}`, {
      ...params
    })
  }

  deletePayment (uid) {
    return this.serviceApi.patch(`/user/seakun-payment/${uid}/status`, {
      isActive: 0
    })
  }

  getReferential (params) {
    return this.serviceApi.get('/referential', {
      params
    })
  }

  getReferral (params) {
    return this.serviceApi.get('/user/referral', {
      params
    })
  }

  getReferralByUid (uid) {
    return this.serviceApi.get(`/user/referral/${uid}`)
  }

  getReferralTransactionByReferralUid (uid, params) {
    return this.serviceApi.get(`/user/referral/${uid}/transaction`, {
      params
    })
  }

  createReferral (params) {
    return this.serviceApi.post('/user/referral', {
      ...params
    })
  }

  updateReferral (uid, params) {
    return this.serviceApi.patch(`/user/referral/${uid}/all`, {
      ...params
    })
  }

  deleteReferral (uid, params) {
    return this.serviceApi.patch(`/user/referral/${uid}/delete`, {
      ...params
    })
  }

  editAccount (params) {
    const { accountUid } = params
    const { accountGroupUid } = params
    const { providerSlug } = params
    return this.serviceApi.patch(`/user/account/${accountUid}/group/${accountGroupUid}/${providerSlug}`, {
      ...params
    })
  }

  removeSlotInAccountGroup ({ accountGroupUid, slotUid }) {
    return this.serviceApi.patch(`user/account/${accountGroupUid}/group/${slotUid}/delete`)
  }

  accountGroupOrderHistory (uid) {
    return this.serviceApi.get(`/user/account/group/${uid}/order/history`)
  }

  sendWishlistNotification (payload) {
    return this.serviceApi.post('user/wishlist/notification', payload)
  }

  sendGroupNotification (payload) {
    return this.notifApi.post('user/group-notif', payload)
  }

  accountMigration (payload) {
    return this.serviceApi.patch('/user/account/group/migration', payload)
  }
}

export default MasterService
