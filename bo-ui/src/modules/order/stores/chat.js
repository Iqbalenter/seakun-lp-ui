import ChatServices from '../../chat/services'
import OrderService from '../services'

// const sortDescendingByDate = (key, value) => {
//   return value.sort(function (a, b) {
//     return b[key] - a[key]
//   })
// }
const sortAscendingByDate = (key, value) => {
  return value.sort(function (a, b) {
    return a[key] - b[key]
  })
}

const defaultState = {
  filterChatHistory: {
    limit: 10,
    page: 1,
    search: '',
    order: 'DESC',
    roomUid: ''
  }
}

export const state = () => ({
  isChatRoomChecking: false,
  selectedChatRoomUid: '',
  chatRoomDetail: null,
  chatHistory: [],
  isShowChatWidget: false,
  isFetchingChatHistory: true,
  filterChatHistory: defaultState.filterChatHistory,
  fileAttachment: null,
  messageUidToReply: null,
  templateChat: null,
  orderDetail: null,
  isShowChatConfig: false,
  chatWidgetConfig: JSON.parse(localStorage.getItem('chatWidgetConfig')) || null
})

export const actions = {
  async getCustomerChatRoom ({ commit, dispatch }, customerUid) {
    try {
      commit('SET_IS_CHAT_ROOM_CHECKING', true)
      const ChatService = new ChatServices(this)
      const getRes = await ChatService.getCustomerChatRoom(customerUid)
      const data = getRes?.data?.data
      if (data) {
        commit('SET_CHAT_ROOM_DETAIL', data)
        dispatch('getChatHistory', data.uid)
      } else {
        commit('SET_CHAT_ROOM_DETAIL', null)
      }
    } catch (error) {
      console.error({ error })
    } finally {
      commit('SET_IS_CHAT_ROOM_CHECKING', false)
      commit('SET_IS_SHOW_CHAT_WIDGET', true)
    }
  },
  async getChatHistory ({ state, commit }, uid) {
    try {
      commit('SET_IS_FETCHING_CHAT_HISTORY', true)
      state.filterChatHistory = {
        ...state.filterChatHistory,
        roomUid: uid || state.filterChatHistory.roomUid
      }

      const ChatService = new ChatServices(this)
      const getRes = await ChatService.getChatHistory(state.filterChatHistory)
      if (getRes.data.meta.status === 200) {
        const { data, pagination } = getRes.data

        state.filterChatHistory = {
          ...state.filterChatHistory,
          ...pagination
        }

        commit('SET_CHAT_HISTORY', data)
      }
    } catch (error) {
      console.error({ error })
    } finally {
      commit('SET_IS_FETCHING_CHAT_HISTORY', false)
    }
  },
  async fetchTemplateChat ({ commit }, uid) {
    try {
      const orderService = new OrderService(this)
      const fetchRes = await orderService.getTemplateChat(uid)
      if (fetchRes.data.meta.status === 200) {
        const { data } = fetchRes.data
        commit('SET_TEMPLATE_CHAT', data)
      }
    } catch (error) {
      console.error({ error })
    }
  },
  setNewMessage ({ state }, data) {
    if (state?.chatRoomDetail?.uid === data?.obj?.roomUid) {
      const exists = state.chatHistory.some(item => item.uid === data.obj.uid)

      if (exists) {
        state.chatHistory = state.chatHistory.map(item =>
          item.uid === data.obj.uid ? data.obj : item
        )
      } else {
        state.chatHistory = [...state.chatHistory, data.obj]
      }
    }
  },
  setLockChatWidget ({ state }, ctx) {
    const { isLocked, lockedByName, lockedByUid, modifiedAt, uid, lastMessage } = ctx.data

    if (uid === state?.chatRoomDetail?.uid) {
      state.chatRoomDetail = {
        ...state.chatRoomDetail,
        isLocked,
        lastMessage,
        lockedByName,
        lockedByUid,
        modifiedAt,
        uid
      }
    }
  },
  changeFilterChatHistory ({ state, dispatch }, filter) {
    state.filterChatHistory = {
      ...state.filterChatHistory,
      ...filter
    }

    dispatch('getChatHistory')
  },
  resetChat ({ state }) {
    state.chatHistory = []
    state.chatRoomDetail = null
    state.filterChatHistory = defaultState.filterChatHistory
  },
  setIsShowChatConfig ({ state }, status) {
    state.isShowChatConfig = status
  },
  resetChatHistory ({ state }) {
    state.chatHistory = []
  }
}

export const mutations = {
  SET_IS_SHOW_CHAT_WIDGET (state, status) {
    state.isShowChatWidget = status
  },
  SET_IS_CHAT_ROOM_CHECKING (state, status) {
    state.isChatRoomChecking = status
  },
  SET_IS_FETCHING_CHAT_HISTORY (state, status) {
    state.isFetchingChatHistory = status
  },
  SET_CHAT_HISTORY (state, data) {
    const merged = [...state.chatHistory, ...data]

    const unique = Array.from(
      new Map(merged.map(item => [item.uid, item])).values()
    )

    const chatHistory = [...sortAscendingByDate('createdAt', unique)]
    state.chatHistory = chatHistory
  },
  SET_CHAT_ROOM_DETAIL (state, data) {
    state.chatRoomDetail = data
  },
  SET_MESSAGE_UID_TO_REPLY (state, uid) {
    state.messageUidToReply = uid
  },
  SET_TEMPLATE_CHAT (state, data) {
    state.templateChat = data
  },
  SET_ATTACHMENT_FILE (state, file) {
    state.fileAttachment = file
  },
  SET_ORDER_DETAIL (state, data) {
    state.orderDetail = data
  },
  SET_CHAT_WIDGET_CONFIG (state, config) {
    state.chatWidgetConfig = config
    localStorage.setItem('chatWidgetConfig', JSON.stringify(config))
  }
}
export const getters = {
  getIsChatRoomChecking (state) {
    return state.isChatRoomChecking
  },
  getIsShowChatWidget (state) {
    return state.isShowChatWidget
  },
  getChatRoomDetail (state) {
    return state.chatRoomDetail
  },
  getIsFechingChatHistory (state) {
    return state.isFetchingChatHistory
  },
  getChatHistory (state) {
    return state.chatHistory
  },
  getFilterChatHistory (state) {
    return state.filterChatHistory
  },
  getFileAttachment (state) {
    return state.fileAttachment
  },
  getMessageUidToReply (state) {
    return state.messageUidToReply
  },
  getTemplateChat (state) {
    return state.templateChat
  },
  getOrderDetail (state) {
    return state.orderDetail
  },
  getIsShowChatConfig (state) {
    return state.isShowChatConfig
  },
  getChatWidgetConfig (state) {
    return state.chatWidgetConfig
  }

}

export default {
  namespaced: true,
  actions,
  state,
  getters,
  mutations
}
