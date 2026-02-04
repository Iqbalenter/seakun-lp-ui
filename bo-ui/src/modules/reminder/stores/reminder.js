import OrderService from 'reminder/services'
import NotificationService from 'reminder/services/notification'

export const state = () => ({
  filterReminderList: {
    providerUid: '',
    reminder: 'r1',
    limit: 10,
    page: 1
  },
  dataReminder: {
    list: [],
    pagination: {},
    loading: true
  }
})

export const getters = {
  getFilterReminder (state) {
    return state.filterReminderList
  },
  getDataReminder (state) {
    return state.dataReminder
  }
}

export const mutations = {
  SET_FILTER_REMINDER_LIST (state, params) {
    state.filterReminderList = params
  },
  SET_LOADING_REMINDER_LIST (state, loading) {
    state.dataReminder = {
      ...state.dataReminder,
      loading
    }
  },
  SET_DATA_REMINDER_LIST (state, { list, pagination }) {
    state.dataReminder = {
      ...state.dataReminder,
      list,
      pagination
    }
  },
  SET_STATUS_REMINDER (state, { index, status }) {
    state.dataReminder.list[index].status = status
  }
}

export const actions = {
  applyFilterReminderList ({ dispatch, commit }, filter) {
    commit('SET_FILTER_REMINDER_LIST', filter)
    dispatch('getReminderList')
  },
  async getReminderList ({ commit, state }) {
    commit('SET_LOADING_REMINDER_LIST', true)
    try {
      const OrderServices = new OrderService(this)
      const fetchReminderList = await OrderServices.getReminderList(state.filterReminderList)
      if (fetchReminderList.data) {
        const { data, pagination } = fetchReminderList.data
        const list = data.map((reminder) => {
          return {
            ...reminder,
            status: 0
          }
        })
        commit('SET_DATA_REMINDER_LIST', { list, pagination })
      } else {
        throw new Error(fetchReminderList)
      }
    } catch (error) {
      console.log(error)
    }
    commit('SET_LOADING_REMINDER_LIST', false)
  },
  async sendSingleMessage ({ commit }, { id, payload }) {
    try {
      const NotificationServices = new NotificationService(this)
      const fetchSendMesage = await NotificationServices.sendSingleMessage(payload)
      if (fetchSendMesage.data) {
        if (fetchSendMesage.data.data.status) {
          commit('SET_STATUS_REMINDER', { index: id, status: 1 })
        } else {
          commit('SET_STATUS_REMINDER', { index: id, status: 2 })
          this.$notifier.showMessage({ content: 'Failed to send message', color: 'bg-danger', title: 'Failed' })
        }
      } else {
        throw new Error(fetchSendMesage)
      }
    } catch (error) {
      console.log(error)
      this.$notifier.showMessage({ content: 'Failed to send message', color: 'bg-danger', title: 'Failed' })
      commit('SET_STATUS_REMINDER', { index: id, status: 2 })
    }
  },
  async resendReminder ({ dispatch }, id, payload) {
    this.$loadingBar.showLoading()
    await dispatch('sendSingleMessage', id, payload)
    this.$loadingBar.hideLoading()
  },
  async sendReminders ({ dispatch, state }) {
    this.$loadingBar.showLoading()
    const sleep = (ms) => {
      return new Promise(resolve => setTimeout(resolve, ms))
    }

    for (const [id, order] of state.dataReminder.list.entries()) {
      const newMessage = order.whatsappTemplate + '\n\n*HARAP TIDAK MEMBALAS PESAN INI*. Pesan ini otomatis dikirim dari sistem Seakun. Apabila mengalami kendala *HARAP MENGHUBUNGI* wa.me/6282124852232 atau Seakun.id/help'
      await sleep(500)
      const cardId = `reminder-card-${id}`
      dispatch('scrollIntoCard', cardId)
      const payload = {
        phone: order.customerPhone,
        message: newMessage,
        isSpintax: 'false',
        isPriority: 'false'
      }
      const min = 3
      const max = 10
      const delay = (Math.floor(Math.random() * max) + min) * 1000
      await sleep(delay)
      await dispatch('sendSingleMessage', { id, payload })
    }
    this.$loadingBar.hideLoading()
  },
  scrollIntoCard ({ state }, elementId) {
    const element = document.getElementById(elementId)
    const offset = 100
    const bodyRect = document.body.getBoundingClientRect().top
    const elementRect = element.getBoundingClientRect().top
    const elementPosition = elementRect - bodyRect
    const offsetPosition = elementPosition - offset

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    })
  }
}

export default {
  namespaced: true,
  actions,
  state,
  getters,
  mutations
}
