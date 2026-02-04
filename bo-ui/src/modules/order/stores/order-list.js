import { toRupiah } from 'helper/utils/currency'
import MasterService from 'master/services'
import OrderServices from 'order/services'
import moment from 'moment'
import { orderStatus } from 'shared/constant/constant'
import { safeFormatDate } from 'shared/helper/utils/date'

export const state = () => ({
  filterOrder: {
    limit: 10,
    page: 1,
    search: '',
    status: undefined,
    typeReminder: '',
    provider: '',
    order: '',
    profilePhone: '',
    profileEmail: '',
    isLockedByMe: undefined,
    profileName: ''
  },
  loading: false,
  loadingAvailableGroup: true,
  orders: {
    list: new Map(),
    pagination: {},
    loading: false
  },
  loginUser: {},
  providers: [],
  availableGroup: [],
  isAssignSuccess: false,
  isChangeStatusSuccess: false,
  dataEditReminder: {
    showModal: false,
    data: {},
    loading: false
  },
  dataEditContact: {
    showModal: false,
    data: {},
    loading: false
  },
  dataKebabUpdateStatus: {
    showModal: false,
    data: {},
    loading: false
  },
  paramTemplateMessage: {
    orderNumber: '',
    orderuid: '',
    phone: '',
    isSpintax: 'false',
    isPriority: 'false'
  },
  isSendMessageSuccess: true,
  orderDetails: {
    order: {},
    showModal: false
  },
  orderExtendChat: {
    showModal: false,
    data: {}
  },
  orderAccountHistory: {
    uid: '',
    data: {},
    showModal: false,
    isFecthingHistory: false
  }
})

export const actions = {
  updateDataMessage ({ commit }, data) {
    commit('SET_PARAM_TEMPLATE_MESSAGE', data)
  },
  updateStatusSendMessage ({ commit }, status) {
    commit('SET_STATUS_SEND_MESSAGE', status)
  },
  setDataEditReminder ({ commit }, data) {
    commit('SET_DATA_EDIT_REMINDER', data)
  },
  onClickModalEditReminder ({ commit }, data) {
    commit('SET_DATA_EDIT_REMINDER', data)
    commit('SET_SHOW_MODAL_EDIT_REMINDER', true)
  },
  setShowModalEditReminder ({ commit }, show) {
    commit('SET_SHOW_MODAL_EDIT_REMINDER', show)
  },
  setDataEditContact ({ commit }, data) {
    commit('SET_DATA_EDIT_CONTACT', data)
  },
  onClickModalEditContact ({ commit }, data) {
    commit('SET_DATA_EDIT_CONTACT', data)
    commit('SET_SHOW_MODAL_EDIT_CONTACT', true)
  },
  setShowModalEditContact ({ commit }, show) {
    commit('SET_SHOW_MODAL_EDIT_CONTACT', show)
  },
  onClickModalUpdateStatus ({ commit }, data) {
    commit('SET_DATA_KEBAB_UPDATE_STATUS', data)
    commit('SET_SHOW_MODAL_KEBAB_UPDATE_STATUS', true)
  },
  setDataKebabUpdateStatus ({ commit }, data) {
    commit('SET_DATA_KEBAB_UPDATE_STATUS', data)
  },
  setShowModalKebabUpdateStatus ({ commit }, show) {
    commit('SET_SHOW_MODAL_KEBAB_UPDATE_STATUS', show)
  },
  setShowModalEditVariant ({ commit }, show) {
    commit('SET_SHOW_MODAL_EDIT_VARIANT', show)
  },
  onClickEditVariant ({ commit }, data) {
    commit('SET_DATA_ORDER_DETAILS', data)
    commit('SET_SHOW_MODAL_EDIT_VARIANT', true)
  },
  updateOrderVariants ({ commit }, data) {
    commit('UPDATE_ORDER_VARIANT', data)
  },
  // async fetchSendTemplateMessage ({ commit }, params) {
  //   this.$loadingBar.showLoading()
  //   commit('SET_STATUS_SEND_MESSAGE', true)
  //   const NotificationService = new NotificationServices(this)
  //   try {
  //     const fetchSendMessage = await NotificationService.sendTemplateMessage(params)
  //     if (fetchSendMessage.data.data.status === true) {
  //       this.$loadingBar.hideLoading()
  //       this.$notifier.showMessage({
  //         content:
  //           'Success send message',
  //         color: 'bg-info',
  //         title: 'Success'
  //       })
  //       const emptyData = {
  //         orderNumber: '',
  //         orderuid: '',
  //         phone: '',
  //         isSpintax: 'false',
  //         isPriority: 'false'
  //       }
  //       commit('SET_PARAM_TEMPLATE_MESSAGE', emptyData)
  //     } else {
  //       throw new Error(fetchSendMessage)
  //     }
  //   } catch (error) {
  //     console.error(error)
  //     this.$loadingBar.hideLoading()
  //     this.$notifier.showMessage({
  //       content:
  //         'Failed to send message',
  //       color: 'bg-danger',
  //       title: 'Error'
  //     })
  //     commit('SET_STATUS_SEND_MESSAGE', false)
  //   }
  // },
  async fetchEditExpireAt ({ commit }, { uid, expiredAt }) {
    const OrderService = new OrderServices(this)
    commit('SET_LOADING_EDIT_REMINDER', true)
    try {
      const fetchEditReminder = await OrderService.editReminder({ uid, expiredAt })
      if (fetchEditReminder) {
        this.$notifier.showMessage({
          content:
            'Success edit reminder & expired date',
          color: 'bg-success',
          title: 'Success'
        })
        commit('UPDATE_ORDER_DATA', { uid, expiredAt })
      }
    } catch (error) {
      console.error(error)
      this.$notifier.showMessage({
        content:
          'Failed to Edit reminder & expired date',
        color: 'bg-danger',
        title: 'Error'
      })
    }
    commit('SET_SHOW_MODAL_EDIT_REMINDER', false)
    commit('SET_LOADING_EDIT_REMINDER', false)
  },
  async fetchKebabUpdateStatusOrder ({ commit, dispatch }, { uid, payload }) {
    commit('SET_LOADING_KEBAB_UPDATE_STATUS', true)
    await dispatch('fetchChangeStatusOrder', { uid, payload })
    commit('SET_SHOW_MODAL_KEBAB_UPDATE_STATUS', false)
    commit('SET_LOADING_KEBAB_UPDATE_STATUS', false)
  },
  async fetchSetLockData ({ commit, dispatch, state }, uid) {
    const username = this.$cookies.get('username')
    try {
      const OrderService = new OrderServices(this)
      state.users?.forEach((user) => {
        if (user.username === username) {
          state.loginUser = user
        }
      })
      const fetchLockOrder = await OrderService.lockOrder(uid)
      if (fetchLockOrder) {
        commit('SET_LOCK_ORDER', uid)
      } else {
        throw new Error(fetchLockOrder)
      }
    } catch (error) {
      console.error(error)
      dispatch('fetchOrder')
      commit('SET_UNLOCK_ORDER', uid)
      this.$notifier.showMessage({
        content:
          'Gagal mengunci order dikarenakan sudah di lock oleh admin lainya',
        color: 'bg-danger',
        title: 'Error'
      })
    }
  },
  async fetchSetUnLockData ({ commit, dispatch }, { uid, time }) {
    try {
      const OrderService = new OrderServices(this)
      const fetchLockOrder = await OrderService.unlockOrder(uid)
      if (fetchLockOrder) {
        commit('SET_UNLOCK_ORDER', { uid, time })
      } else {
        throw new Error(fetchLockOrder)
      }
    } catch (error) {
      dispatch('fetchOrder')
      commit('SET_LOCK_ORDER', uid)
      this.$notifier.showMessage({
        content: 'Error occured, Please try again later',
        color: 'bg-danger',
        title: 'Error'
      })
    }
  },
  applyFilterOrder ({ state, dispatch, commit }, filterData) {
    commit('SET_FILTER_DATA', { ...state.filterOrder, ...filterData })
    dispatch('fetchOrder')
  },
  async fetchOrder ({ commit, state }) {
    commit('SET_LOADING_ORDER', true)
    try {
      const OrderService = new OrderServices(this)

      const fetchOrderList = await OrderService.getOrder(state.filterOrder)
      if (fetchOrderList) {
        const { data, pagination } = fetchOrderList.data
        commit('SET_ORDER_LIST', { data, pagination })
      } else {
        throw new Error(fetchOrderList)
      }
    } catch (error) {
      console.error(error)
      this.$notifier.showMessage({
        content: 'Error occured, Please try again later',
        color: 'bg-danger',
        title: 'Error'
      })
    }
    commit('SET_LOADING_ORDER', false)
  },
  async getAvailableGroup ({ commit }, { providerUid, isHost, attribute }) {
    commit('SET_LOADING_AVAILABLE_GROUP', true)
    try {
      const MasterServices = new MasterService(this)

      const fetchAvailableGroup = await MasterServices.getAvailableAccountByProvider(
        providerUid,
        1,
        isHost,
        attribute
      )
      if (fetchAvailableGroup) {
        const { data } = fetchAvailableGroup.data
        commit('SET_AVAILABLE_GROUP', { data })
      } else {
        throw new Error(fetchAvailableGroup)
      }
    } catch (error) {
      console.error(error)
      this.$notifier.showMessage({
        content: 'Error occured, Please try again later',
        color: 'bg-danger',
        title: 'Error'
      })
    }
    commit('SET_LOADING_AVAILABLE_GROUP', false)
  },
  async editOrderNotes ({ commit }, params) {
    this.$loadingBar.showLoading()
    try {
      const OrderService = new OrderServices(this)
      const fetchEditNotes = await OrderService.editOrderNotes(params.orderUid, params.notes)
      if (fetchEditNotes) {
        this.$notifier.showMessage({
          content: 'Notes updated successfully',
          color: 'bg-success',
          title: 'Success'
        })
      }
      commit('UPDATE_ORDER_DATA', { uid: params.orderUid, notes: params.notes })
    } catch (err) {
      this.$notifier.showMessage({
        content: 'Failed to update Order Notes, Please try again later',
        color: 'bg-danger',
        title: 'Error'
      })
    }
    this.$loadingBar.hideLoading()
  },
  async assignAndChangeStatus ({ dispatch, state, commit }, { params, uid, status }) {
    await dispatch('assignGroup', { params, isContinue: false })
    if (state.isAssignSuccess) {
      // await dispatch('fetchChangeStatusOrder', { uid, status })
      commit('SET_ASSIGN_STATUS_SUCCESS', false)
    }
  },
  async changeStatusAndSendMessage ({ dispatch, commit, state }, { params, uid, status }) {
    await dispatch('fetchChangeStatusOrder', { uid, status })
    if (state.isChangeStatusSuccess) {
      await dispatch('fetchSendTemplateMessage', params)
      commit('SET_CHANGE_ORDER_STATUS_SUCCESS', false)
    }
  },
  async fetchChangeStatusOrder ({ commit, dispatch, state }, { uid, payload }) {
    this.$loadingBar.showLoading()
    try {
      const OrderService = new OrderServices(this)
      await OrderService.updateOrderStatus(uid, payload)
      this.$loadingBar.hideLoading()
      this.$notifier.showMessage({
        content: 'Status updated successfully',
        color: 'bg-success',
        title: 'Success'
      })
      commit('SET_CHANGE_ORDER_STATUS_SUCCESS', true)
      const dataOrder = state.orders.list.get(uid)
      this.$activityTracker.add(`Update status order ${dataOrder.orderNumber} to ${orderStatus[payload.status]}`)
      dispatch('fetchOrder')
      return true
    } catch (err) {
      console.log('Error changing status:', err)

      this.$loadingBar.hideLoading()
      this.$notifier.showMessage({
        content: 'Failed to update Status Order, Please try again later',
        color: 'bg-danger',
        title: 'Error'
      })
      commit('SET_CHANGE_ORDER_STATUS_SUCCESS', false)
      return false
    }
  },
  // DEPRECATED ===========================
  async fetchChangeStatusOrderExtend ({ commit, dispatch }, { uid, payload }) {
    this.$loadingBar.showLoading()
    try {
      const OrderService = new OrderServices(this)
      const fetchUpdateStatus = await OrderService.updateOrderStatus(uid, payload)
      if (fetchUpdateStatus) {
        if (fetchUpdateStatus.data.meta.message.toLowerCase() === 'failed message') {
          this.$notifier.showMessage({
            content: 'Failed to send message',
            color: 'bg-warning',
            title: 'Error'
          })
          commit('SET_STATUS_SEND_MESSAGE', false)
        } else {
          this.$notifier.showMessage({
            content: 'Success update status and send message',
            color: 'bg-info',
            title: 'Success'
          })
        }
        this.$loadingBar.hideLoading()
        commit('SET_CHANGE_ORDER_STATUS_SUCCESS', true)
        dispatch('fetchOrder')
      } else {
        throw new Error(fetchUpdateStatus)
      }
    } catch (err) {
      this.$loadingBar.hideLoading()
      this.$notifier.showMessage({
        content: 'Failed to update status and send message',
        color: 'bg-danger',
        title: 'Error'
      })
      commit('SET_CHANGE_ORDER_STATUS_SUCCESS', false)
    }
  },
  async fetchExtendOrder ({ dispatch, commit }, data) {
    this.$loadingBar.showLoading()
    try {
      const OrderService = new OrderServices(this)
      const fetchExtendOrder = await OrderService.updateExtendOrder(data.orderUid, data)
      if (fetchExtendOrder.status === 200) {
        this.$notifier.showMessage({
          content: 'Order activated successfully',
          color: 'bg-success',
          title: 'Success'
        })
        this.$activityTracker.add(`Update order ${data?.orderNumber} to Renewed`)
      } else {
        throw new Error(fetchExtendOrder)
      }
      this.$loadingBar.hideLoading()
      dispatch('fetchOrder')
      const resData = fetchExtendOrder.data.data.data
      if (resData && resData.cycle === 1) {
        commit('SET_DATA_CHAT_EXTEND', { isShow: true, data: resData })
      }
    } catch (error) {
      this.$loadingBar.hideLoading()
      this.$notifier.showMessage({
        content: 'Failed to extend order',
        color: 'bg-danger',
        title: 'Error'
      })
    }
  },
  async assignGroup ({ dispatch, commit, state }, { params, isContinue }) {
    this.$loadingBar.showLoading()
    try {
      const OrderService = new OrderServices(this)
      const fetchAssignGroup = await OrderService.updateOrderAssignAccount(params)
      if (fetchAssignGroup.status === 200) {
        commit('SET_ASSIGN_STATUS_SUCCESS', true)
        this.$notifier.showMessage({
          content: 'Group Assigned successfully',
          color: 'bg-success',
          title: 'Success'
        })
      } else {
        throw new Error(fetchAssignGroup)
      }
      this.$loadingBar.hideLoading()
      if (!isContinue) {
        dispatch('fetchOrder')
        const resData = fetchAssignGroup.data.data.data
        if (resData && resData.cycle === 1 && params.setActive) {
          commit('SET_DATA_CHAT_EXTEND', { isShow: true, data: resData })
        }
      }
      const selectedGroup = state.availableGroup.find(group => group.accountUid === params.accountUid)
      this.$activityTracker.add(`Assign order ${params.orderNumber} to group ${selectedGroup?.providerCode || ''}${params.setActive ? ' and set to active' : ''}`)
    } catch (err) {
      console.log('error assign group', err)

      this.$loadingBar.hideLoading()
      this.$notifier.showMessage({
        content: 'Failed to Assign Group, Please try again later',
        color: 'bg-danger',
        title: 'Error'
      })
      commit('SET_ASSIGN_STATUS_SUCCESS', false)
    }
  },
  async editProfile ({ commit }, params) {
    this.$loadingBar.showLoading()
    try {
      const OrderService = new OrderServices(this)
      const fetchEditProfile = await OrderService.editProfile(params.uid, params.payload)
      if (fetchEditProfile) {
        this.$notifier.showMessage({
          content: 'Profile updated successfully',
          color: 'bg-success',
          title: 'Success'
        })
      }

      commit('UPDATE_ORDER_DATA', { uid: params.uid, ...params.payload })
    } catch (err) {
      this.$notifier.showMessage({
        content: 'Failed to update Profile, Please try again later',
        color: 'bg-danger',
        title: 'Error'
      })
    }
    this.$loadingBar.hideLoading()
    commit('SET_SHOW_MODAL_EDIT_CONTACT', false)
  },
  setDataChatExtend ({ commit }, data) {
    commit('SET_DATA_CHAT_EXTEND', data)
  },
  async onClickHistory ({ commit }, uid) {
    try {
      commit('SET_DATA_ORDER_ACCOUNT_HISTORY', { isFecthingHistory: true, uid })
      const OrderService = new OrderServices(this)
      const getRes = await OrderService.getOrderAccountGroupHistory(uid)
      const data = getRes?.data?.data
      if (data) {
        commit('SET_DATA_ORDER_ACCOUNT_HISTORY', { data, showModal: true })
      }
    } catch (error) {
      const content = error?.response?.data?.message || 'Error Occured, please Try Again Later'
      this.$notifier.showMessage({ content, color: 'bg-danger', title: 'Error' })
      console.error('error')
    } finally {
      commit('SET_DATA_ORDER_ACCOUNT_HISTORY', { isFecthingHistory: false })
    }
  }
}

export const mutations = {
  SET_ASSIGN_STATUS_SUCCESS (state, status) {
    state.isAssignSuccess = status
  },
  SET_CHANGE_ORDER_STATUS_SUCCESS (state, status) {
    state.isChangeStatusSuccess = status
  },
  SET_STATUS_SEND_MESSAGE (state, status) {
    state.isSendMessageSuccess = status
  },
  SET_PARAM_TEMPLATE_MESSAGE (state, dataMessage) {
    state.paramTemplateMessage = dataMessage
  },
  SET_LOADING_ORDER (state, loading) {
    state.orders.loading = loading
  },
  SET_ORDER_LIST (state, { data, pagination }) {
    const listMap = new Map()
    data.map(val => listMap.set(val.uid, val))

    state.orders = {
      list: listMap,
      pagination
    }
  },
  SET_LOADING_AVAILABLE_GROUP (state, loading) {
    state.loadingAvailableGroup = loading
  },
  SET_AVAILABLE_GROUP (state, { data }) {
    const newArr = []
    for (const [key, value] of Object.entries(data)) {
      const newObj = {
        value: value[0].accountUid,
        text: `${value[0].providerCode}-${value[0].group} ${value[0].status.value} (${toRupiah(value[0].accountPrice, 0)}) (${value[0].totalMember} Members)`,
        member: value,
        providerCode: `${value[0].providerCode}-${value[0].group}`,
        accountUid: value[0].accountUid
      }
      newArr.push(newObj)
    }
    state.availableGroup = newArr
  },
  SET_FILTER_DATA (state, filterData) {
    state.filterOrder = filterData
  },
  SET_LOCK_ORDER (state, uid) {
    const dataList = state.orders.list
    const dataOrder = state.orders.list.get(uid)
    const locker = this.$cookies.get('username')
    let lockedEmail = ''
    state.users?.forEach((user) => {
      if (user.username === locker) {
        lockedEmail = user.username
      }
    })

    dataList.set(uid, {
      ...dataOrder,
      isLocked: 1,
      lockedBy: this.$cookies.get('username'),
      lockedByEmail: lockedEmail,
      modifiedByName: lockedEmail
    })
    state.orders = {
      ...state.orders,
      list: dataList
    }
  },
  SET_UNLOCK_ORDER (state, { uid, time }) {
    const dataList = state.orders.list
    const dataOrder = state.orders.list.get(uid)

    dataList.set(uid, {
      ...dataOrder,
      isLocked: 0,
      lockedBy: null,
      lockedByEmail: null,
      modifiedAt: time
    })
    state.orders = {
      ...state.orders,
      list: dataList
    }
  },
  UPDATE_ORDER_DATA (state, data) {
    const dataList = state.orders.list
    const dataOrder = state.orders.list.get(data.uid)

    dataList.set(data.uid, {
      ...dataOrder,
      profileName: data.profileName ? data.profileName : dataOrder.profileName,
      profileEmail: data.profileEmail ? data.profileEmail : dataOrder.profileEmail,
      profilePhone: data.profilePhone ? data.profilePhone : dataOrder.profilePhone,
      profilePassword: data.profilePassword ? data.profilePassword : dataOrder.profilePassword,
      profileDevice: data.profileDevice || data.profileDevice === null ? data.profileDevice : dataOrder.profileDevice,
      notes: data.notes || data.notes === '' ? data.notes : dataOrder.notes,
      expiredAt: data.expiredAt ? moment(data.expiredAt).unix() : dataOrder.expiredAt,
      modifiedAt: moment().unix(),
      modifiedBy: this.$cookies.get('username'),
      modifiedByName: this.$cookies.get('username')
    })
    state.orders = {
      ...state.orders,
      list: dataList
    }
    const details = [
      data.profileName ? `profile name: ${data.profileName}` : '',
      data.profileEmail ? `profile email: ${data.profileEmail}` : '',
      data.profilePhone ? `profile phone: ${data.profilePhone}` : '',
      data.profileDevice ? `profile device: ${data.profileDevice}` : '',
      data.notes || data.notes === '' ? `notes: ${data.notes}` : '',
      data.expiredAt ? `expired at: ${safeFormatDate(data.expiredAt)}` : ''
    ]
      .filter(Boolean)
      .join(', ')

    this.$activityTracker.add(
  `Update order ${dataOrder.orderNumber}${details ? ` (${details})` : ''}`
    )
  },
  SET_DATA_EDIT_REMINDER (state, data) {
    state.dataEditReminder = {
      ...state.dataEditReminder,
      data
    }
  },
  SET_LOADING_EDIT_REMINDER (state, loading) {
    state.dataEditReminder = {
      ...state.dataEditReminder,
      loading
    }
  },
  SET_SHOW_MODAL_EDIT_REMINDER (state, show) {
    state.dataEditReminder = {
      ...state.dataEditReminder,
      showModal: show
    }
  },
  SET_DATA_EDIT_CONTACT (state, data) {
    state.dataEditContact = {
      ...state.dataEditContact,
      data
    }
  },
  SET_LOADING_EDIT_CONTACT (state, loading) {
    state.dataEditContact = {
      ...state.dataEditContact,
      loading
    }
  },
  SET_SHOW_MODAL_EDIT_CONTACT (state, show) {
    state.dataEditContact = {
      ...state.dataEditContact,
      showModal: show
    }
  },
  SET_DATA_KEBAB_UPDATE_STATUS (state, data) {
    state.dataKebabUpdateStatus = {
      ...state.dataKebabUpdateStatus,
      data
    }
  },
  SET_LOADING_KEBAB_UPDATE_STATUS (state, loading) {
    state.dataKebabUpdateStatus = {
      ...state.dataKebabUpdateStatus,
      loading
    }
  },
  SET_SHOW_MODAL_KEBAB_UPDATE_STATUS (state, show) {
    state.dataKebabUpdateStatus = {
      ...state.dataKebabUpdateStatus,
      showModal: show
    }
  },
  SET_DATA_ORDER_DETAILS (state, orderData) {
    state.orderDetails = {
      ...state.orderDetails,
      data: orderData
    }
  },
  SET_SHOW_MODAL_EDIT_VARIANT (state, isShow) {
    state.orderDetails = {
      ...state.orderDetails,
      showModal: isShow
    }
  },
  UPDATE_ORDER_VARIANT (state, data) {
    const existingOrder = state.orders.list.get(data.uid)
    const { duration, price, name } = data.packageVariant
    const { finalPrice } = data.payment

    if (existingOrder) {
      const updatedOrder = {
        ...existingOrder,
        duration,
        payment: {
          ...existingOrder.payment,
          finalPrice
        },
        packageVariant: {
          ...existingOrder.packageVariant,
          finalPrice,
          price,
          name
        }
      }

      const newList = new Map(state.orders.list)
      newList.set(data.uid, updatedOrder)

      state.orders.list = newList
    }
  },
  UPDATE_FOLLOW_UP_COUNT_BY_ID (state, uid) {
    const dataList = state.orders.list
    const dataOrder = state.orders.list.get(uid)

    if (!dataOrder) { return }
    const todayStart = moment().startOf('day')
    const unixTimestamp = todayStart.unix()
    const followupCount = dataOrder.followupCount + 1
    const followupAt = unixTimestamp

    dataList.set(uid, {
      ...dataOrder,
      followupCount,
      followupAt
    })

    state.orders = {
      ...state.orders,
      list: dataList
    }
  },
  SET_DATA_CHAT_EXTEND (state, data) {
    state.orderExtendChat = {
      showModal: data.isShow,
      data: data.data
    }
  },
  SET_DATA_ORDER_ACCOUNT_HISTORY (state, data) {
    state.orderAccountHistory = {
      ...state.orderAccountHistory,
      uid: data?.uid ?? state.orderAccountHistory?.uid,
      showModal: data?.showModal ?? state.orderAccountHistory?.showModal,
      data: data?.data ?? state.orderAccountHistory?.data,
      isFecthingHistory: data?.isFecthingHistory ?? state.orderAccountHistory?.isFecthingHistory
    }
  }
}

export const getters = {
  getLoadingAvailableGroup: (state) => {
    return state.loadingAvailableGroup
  },
  getOrders: (state) => {
    return state.orders
  },
  getOrderById: state => (uid) => {
    return state.orders.list.get(uid)
  },
  getFilterOrder: (state) => {
    return state.filterOrder
  },
  getAvailableGroup: (state) => {
    return state.availableGroup
  },
  getActiveUser: (state) => {
    return state.loginUser
  },
  getStatusSendMessage: (state) => {
    return state.isSendMessageSuccess
  },
  getParamTemplateMessage: (state) => {
    return state.paramTemplateMessage
  },
  getEditReminder: (state) => {
    return state.dataEditReminder
  },
  getEditContact: (state) => {
    return state.dataEditContact
  },
  getKebabUpdateStatusData: (state) => {
    return state.dataKebabUpdateStatus
  },
  getOrderDetails: (state) => {
    return state.orderDetails
  },
  getChatExtend: (state) => {
    return state.orderExtendChat
  },
  getOrderAccountHistory: (state) => {
    return state.orderAccountHistory
  }
}

export default {
  namespaced: true,
  actions,
  state,
  getters,
  mutations
}
