import axios from 'axios'
import { removeToken, setToken } from 'helper/utils/tokenAuth'
// import { API_AUTH_URL } from 'constant/api.constant'
import Cookies from 'js-cookie'

let isRefreshing = false
let refreshSubscribers = []

const subscribeTokenRefresh = (cb) => {
  refreshSubscribers.push(cb)
}

const onRefreshComplete = (token) => {
  refreshSubscribers.forEach(cb => cb(token))
  refreshSubscribers = []
}

const httpRequest = function (context, url) {
  const CancelToken = axios.CancelToken
  let serviceAbort
  const API_BASE_CONFIG = {
    baseURL: url,
    timeout: 60000,
    cancelToken: new CancelToken((c) => {
      serviceAbort = c
    })
  }
  const serviceApi = axios.create(API_BASE_CONFIG)

  const axiosInterceptorsRequest = (config) => {
    config.headers['Content-Type'] = 'application/json'
    config.headers['Access-Control-Requested-Key'] = 'DnSBc8qKvyKsryqf8fL1q9WP7'
    const token = context ? context.$cookies.get('ATS') : Cookies.get('ATS')
    if (token) {
      config.headers['Access-Control-Requested-Token'] = token
    }
    return config
  }

  const axiosInterceptorsRequestError = (error) => {
    return Promise.reject(error)
  }

  const axiosInterceptorsResponseSuccess = (response) => {
    return response
  }

  const axiosInterceptorsResponseError = async (error) => {
    const { config, data, status } = error.response || {}
    if (data && [401, 400].includes(status) && !config._retry && config.url !== '/user/sign/in') {
      // check token is changed
      if (config.headers['Access-Control-Requested-Token'] !== context.$cookies.get('ATS')) {
        config.headers['Access-Control-Requested-Token'] = `${context.$cookies.get('ATS')}`
        config._retry = true
        return axios(config)
      }

      if (isRefreshing) {
        return new Promise((resolve) => {
          subscribeTokenRefresh((token) => {
            config.headers['Access-Control-Requested-Token'] = token
            resolve(axios(config))
          })
        })
      }

      isRefreshing = true
      const rToken = context ? context.$cookies.get('RTS') : Cookies.get('RTS')
      const getRefreshToken = await fetchRefreshToken(rToken, context)

      if (getRefreshToken) {
        setToken(context || { $cookies: Cookies }, getRefreshToken)
        const newToken = getRefreshToken.accessToken
        config.headers['Access-Control-Requested-Token'] = newToken
        config._retry = true
        if (context.$adminSocket?.connected) {
          console.error('[httpRequest] Disconnecting the admin socket')
          context.$adminSocket.disconnect()
          context.$adminSocket.io.opts.auth.userToken = newToken
          console.error('[httpRequest] Connecting the admin socket')
          context.$adminSocket.connect()
        }

        onRefreshComplete(newToken)
        isRefreshing = false

        return axios(config)
      } else {
        removeToken(context)
        window.location.replace('/auth/signin')
      }
    }

    return Promise.reject(error)
  }

  serviceApi.interceptors.response.use(
    axiosInterceptorsResponseSuccess,
    axiosInterceptorsResponseError
  )

  serviceApi.interceptors.request.use(
    axiosInterceptorsRequest,
    axiosInterceptorsRequestError
  )

  return {
    serviceApi,
    serviceAbort
  }
}

const fetchRefreshToken = async (refreshToken, context) => {
  try {
    const gerRefreshToken = await axios.get(context.$apiUrls.API_AUTH_URL + '/user/token/refresh', {
      headers: {
        'Access-Control-Requested-Rtoken': `${refreshToken}`,
        'Access-Control-Requested-Key': 'DnSBc8qKvyKsryqf8fL1q9WP7'
      }
    })
    if (gerRefreshToken.data?.data) {
      return gerRefreshToken.data?.data
    }
  } catch (error) {
    console.error(error)
  }
}

export default httpRequest
