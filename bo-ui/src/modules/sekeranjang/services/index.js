import httpRequest from 'helper/http/httpRequest'
import moment from 'moment'
// import { API_MASTER_URL } from 'shared/constant/api.constant'

class SekeranjangService {
  constructor (ctx) {
    this.ctx = ctx
    this.serviceApi = httpRequest(ctx, ctx.$apiUrls.API_MASTER_URL).serviceApi
  }

  getReferential (params) {
    return this.serviceApi.get('/user/sekeranjang/referential', {
      params
    })
  }

  addProduct (params) {
    return this.serviceApi.post('/user/sekeranjang/product', params, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  }

  addProductImage (params) {
    return this.serviceApi.post('/user/sekeranjang/product/image', params, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  }

  getProduct (params) {
    return this.serviceApi.get('/user/sekeranjang/product', {
      params
    })
  }

  getProductByUid (uid) {
    return this.serviceApi.get(`/user/sekeranjang/product/${uid}`)
  }

  getImageByProductUid (uid) {
    return this.serviceApi.get(`/user/sekeranjang/product/${uid}/images`)
  }

  updateProductStatus (uid, status) {
    return this.serviceApi.patch(`/user/sekeranjang/product/${uid}/status`, { status })
  }

  updateImageSequence (productUid, imageUid, sequence) {
    return this.serviceApi.patch(`/user/sekeranjang/product/${productUid}/image/${imageUid}`, { sequence })
  }

  deleteImage (uid, fileName) {
    return this.serviceApi.delete(`/user/sekeranjang/product/image/${uid}/file/${fileName}`)
  }

  updateProduct (uid, params) {
    return this.serviceApi.patch(`/user/sekeranjang/product/${uid}/all`, { ...params })
  }

  getOrder (params) {
    return this.serviceApi.get('/user/sekeranjang/order', {
      params
    })
  }

  getOrderByUid (uid) {
    return this.serviceApi.get(`/user/sekeranjang/order/${uid}`)
  }

  updateOrderStatus (uid, status) {
    return this.serviceApi.patch(`/user/sekeranjang/order/${uid}/status`, { status })
  }

  updateOrder (uid, params) {
    return this.serviceApi.patch(`/user/sekeranjang/order/${uid}/all`, {
      ...params
    })
  }

  createAccount ({ providerUid, seakunEmailUid, group, isHost, startAt, paymentAt, payment, password, netflix, spotify, disney, status, notes, hbo, zoom }) {
    let paramProvider
    if (netflix.pinAdmin) {
      paramProvider = {
        netflix: {
          ...netflix
        }
      }
    }

    if (disney.phoneNumber) {
      paramProvider = {
        disney: {
          ...disney
        }
      }
    }

    if (spotify.invitationLink) {
      paramProvider = {
        spotify: {
          ...spotify
        }
      }
    }

    if (hbo.pinHbo) {
      paramProvider = {
        hbo: {
          ...hbo
        }
      }
    }

    if (zoom.linkZoom) {
      paramProvider = {
        zoom: {
          ...zoom
        }
      }
    }
    return this.serviceApi.post('/user/account', {
      providerUid,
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

  updateAccount (uid, { providerUid, password, seakunEmailUid, group, startAt, paymentAt, payment, isHost, isHostChange, status, notes, netflix, spotify, disney, hbo, zoom }) {
    let spotifyTemp = null
    let netflixTemp = null
    let disneyTemp = null
    let hboTemp = null
    let zoomTemp = null

    if (!zoom.linkZoom) {
      zoomTemp = undefined
    } else {
      zoomTemp = zoom
    }

    if (!hbo.pinHbo) {
      hboTemp = undefined
    } else {
      hboTemp = hbo
    }

    if (!disney.phoneNumber) {
      disneyTemp = undefined
    } else {
      disneyTemp = disney
    }

    if (!spotify.invitationLink) {
      spotifyTemp = undefined
    } else {
      spotifyTemp = spotify
    }

    if (!netflix.pinAdmin) {
      netflixTemp = undefined
    } else {
      netflixTemp = netflix
    }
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
      spotify: spotifyTemp,
      netflix: netflixTemp,
      disney: disneyTemp,
      hbo: hboTemp,
      zoom: zoomTemp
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
}

export default SekeranjangService
