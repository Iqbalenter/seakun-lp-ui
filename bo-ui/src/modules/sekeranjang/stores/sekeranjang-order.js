// import { toRupiah } from 'helper/utils/currency'
import SekeranjangService from 'sekeranjang/services'

export const state = () => ({
  filterOrder: {
    limit: 10,
    page: 1,
    keyword: '',
    status: undefined
  },
  filterReferential: {
    limit: 50,
    page: 1,
    keyword: '',
    order: '',
    sort: ''
  },
  orderDetail: {
    data: {},
    loading: false
  },
  orders: {
    list: [],
    pagination: {},
    loading: false
  },
  referentials: {
    list: [],
    pagination: {},
    loading: false
  },
  isLoadingEdit: false,
  isShowModalEdit: false
})

export const actions = {
  applyFilterReferential ({ state, dispatch, commit }, filterData) {
    commit('SET_FILTER_REFERENTIAL', { ...state.filterReferential, ...filterData })
    dispatch('fetchReferential')
  },
  applyFilterOrder ({ state, dispatch, commit }, filterData) {
    commit('SET_FILTER_DATA', { ...state.filterOrder, ...filterData })
    dispatch('fetchOrder')
  },
  updateShowModalEdit ({ commit }, show) {
    commit('SET_SHOW_MODAL_EDIT', show)
  },
  async fetchReferential ({ commit, state }) {
    commit('SET_LOADING_REFERENTIAL', true)
    try {
      const SekeranjangServices = new SekeranjangService(this)
      const fetchReferentials = await SekeranjangServices.getReferential(state.filterReferential)
      if (fetchReferentials) {
        const { data, pagination } = fetchReferentials.data
        commit('SET_REFERENTIAL_LIST', { data, pagination })
      } else {
        throw new Error(fetchReferentials)
      }
    } catch (err) {
      console.log(err)
      this.$notifier.showMessage({
        content: 'Error occured. Please try again later',
        color: 'bg-danger',
        title: 'Error'
      })
    }
    commit('SET_LOADING_REFERENTIAL', false)
  },
  async fetchOrder ({ commit, state }) {
    commit('SET_LOADING_ORDER', true)
    try {
      const SekeranjangServices = new SekeranjangService(this)
      const fetchOrders = await SekeranjangServices.getOrder(state.filterOrder)
      if (fetchOrders) {
        const { data, pagination } = fetchOrders.data
        commit('SET_ORDER_LIST', { data, pagination })
      } else {
        throw new Error(fetchOrders)
      }
    } catch (err) {
      console.log(err)
      this.$notifier.showMessage({
        content: 'Error occured. Please try again later',
        color: 'bg-danger',
        title: 'Error'
      })
    }
    commit('SET_LOADING_ORDER', false)
  },
  async fetchOrderByUid ({ commit }, orderUid) {
    commit('SET_LOADING_ORDER_DETAIL', true)
    try {
      const SekeranjangServices = new SekeranjangService(this)
      const fetchOrderDetail = await SekeranjangServices.getOrderByUid(orderUid)
      if (fetchOrderDetail) {
        const { data } = fetchOrderDetail.data
        commit('SET_ORDER_DETAIL', { data })
      } else {
        throw new Error(fetchOrderDetail)
      }
    } catch (err) {
      console.log(err)
      this.$notifier.showMessage({
        content: 'Error occured. Please try again later',
        color: 'bg-danger',
        title: 'Error'
      })
    }
    commit('SET_LOADING_ORDER_DETAIL', false)
  },
  async updateOrder ({ dispatch, commit }, { uid, param }) {
    commit('SET_LOADING_EDIT', true)
    try {
      const SekeranjangServices = new SekeranjangService(this)
      const fetchEditOrder = await SekeranjangServices.updateOrder(uid, param)
      if (fetchEditOrder) {
        this.$notifier.showMessage({
          content: 'Order updated successfully',
          color: 'bg-success',
          title: 'Success'
        })
        commit('SET_SHOW_MODAL_EDIT', false)
        dispatch('fetchOrder')
      } else {
        throw new Error(fetchEditOrder)
      }
    } catch (err) {
      console.log(err)
      this.$notifier.showMessage({
        content: 'Failed to update order, Please try again later',
        color: 'bg-danger',
        title: 'Error'
      })
    }
    commit('SET_LOADING_EDIT', false)
  },
  async updateOrderStatus ({ dispatch, commit }, { uid, status }) {
    this.$loadingBar.showLoading()
    try {
      const SekeranjangServices = new SekeranjangService(this)
      const fetchEditOrderStatus = await SekeranjangServices.updateOrderStatus(uid, status)
      if (fetchEditOrderStatus) {
        this.$loadingBar.hideLoading()
        this.$notifier.showMessage({
          content: 'Order status updated successfully',
          color: 'bg-success',
          title: 'Success'
        })
        dispatch('fetchOrder')
      } else {
        throw new Error(fetchEditOrderStatus)
      }
    } catch (err) {
      console.log(err)
      this.$notifier.showMessage({
        content: 'Failed to update order status, Please try again later',
        color: 'bg-danger',
        title: 'Error'
      })
    }
  }
}

export const mutations = {
  SET_FILTER_REFERENTIAL (state, filterData) {
    state.filterReferential = filterData
  },
  SET_LOADING_REFERENTIAL (state, loading) {
    state.referentials = {
      ...state.referentials,
      loading
    }
  },
  SET_REFERENTIAL_LIST (state, { data, pagination }) {
    state.referentials = {
      ...state.referentials,
      list: data,
      pagination
    }
  },
  SET_FILTER_DATA (state, filterData) {
    state.filterOrder = filterData
  },
  SET_LOADING_ORDER (state, loading) {
    state.orders = {
      ...state.orders,
      loading
    }
  },
  SET_LOADING_ORDER_DETAIL (state, loading) {
    state.orderDetail = {
      ...state.orderDetail,
      loading
    }
  },
  SET_ORDER_LIST (state, { data, pagination }) {
    state.orders = {
      ...state.orders,
      list: data,
      pagination
    }
  },
  SET_ORDER_DETAIL (state, { data }) {
    state.orderDetail = {
      ...state.orderDetail,
      data
    }
  },
  SET_LOADING_EDIT (state, loading) {
    state.isLoadingEdit = loading
  },
  SET_SHOW_MODAL_EDIT (state, show) {
    state.isShowModalEdit = show
  }
}

export const getters = {
  getReferentials: (state) => {
    return state.referentials
  },
  getOrders: (state) => {
    return state.orders
  },
  getOrderDetail: (state) => {
    return state.orderDetail
  },
  getFilterOrder: (state) => {
    return state.filterOrder
  },
  getLodingEdit: (state) => {
    return state.isLoadingEdit
  },
  getShowModalEdit: (state) => {
    return state.isShowModalEdit
  }
}

export default {
  namespaced: true,
  actions,
  state,
  getters,
  mutations
}
