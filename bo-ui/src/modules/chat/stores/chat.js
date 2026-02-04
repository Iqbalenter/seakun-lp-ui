/* eslint-disable no-unused-vars */
import moment from 'moment'
import ChatServices from 'chat/services'

const sortDescendingByDate = (key, value) => {
  return value.sort(function (a, b) {
    return b[key] - a[key]
  })
}
const sortAscendingByDate = (key, value) => {
  return value.sort(function (a, b) {
    return a[key] - b[key]
  })
}

const defaultState = {
  filterChatRoom: {
    limit: 10,
    page: 1,
    keyword: '',
    isUnread: '',
    order: 'DESC',
    isLocked: '',
    offset: 0,
    type: 'main',
    lockedBy: ''
  },
  filterChatHistory: {
    limit: 100,
    page: 1,
    search: '',
    order: 'DESC'
  },
  filterSearchMessage: {
    limit: 100,
    page: 1,
    search: '',
    order: 'DESC'
  },
  filterChatFrom: {
    limit: 10,
    page: 1,
    keyword: '',
    isUnread: '',
    order: 'DESC',
    isLocked: '',
    offset: 0,
    type: 'main',
    lockedBy: ''

  },
  searchMessageKeyword: null
}
export const state = () => ({
  filterChatRoom: defaultState.filterChatRoom,
  filterChatFrom: defaultState.filterChatFrom,
  filterChatHistory: defaultState.filterChatHistory,
  selectedChatListUid: undefined,
  loadingChatRoom: false,
  loadingChatHistory: false,
  chat: {
    chatRooms: [],
    pagination: {}
  },
  attachmentFile: null,
  messageUidToReply: null,
  conversationIsLockedByMe: false,
  conversationIsUnLocked: false,
  conversationLockedByName: null,
  selectedChatUid: '',
  conversationData: null,
  selectedChat: {},
  unreadCount: 0,
  searchMessageList: [],
  filterSearchMessage: defaultState.filterSearchMessage,
  chatTemplateFilter: {
    limit: 10,
    page: 1,
    keyword: ''
  },
  chatTemplate: {
    list: [],
    pagination: {},
    isFetchingTemplate: true
  },
  isFetchingSearchMessage: false
})

export const actions = {
  async fetchChatRoom ({ state, commit }) {
    commit('SET_LOADING_CHAT_ROOM', true)
    try {
      const ChatService = new ChatServices(this)
      const { filterChatRoom } = state
      const fetchChatList = await ChatService.getChatListFrom(filterChatRoom)
      if (fetchChatList.data.meta.status === 200) {
        const { data, pagination } = fetchChatList.data
        const chatRooms = []
        data?.forEach((chat) => {
          chatRooms.push({ ...chat, chatHistory: [] })
        })
        commit('SET_BULK_CHAT_ROOM', chatRooms)
        state.chat.pagination = pagination
        commit('SET_FILTER_CHAT_ROOM', { page: pagination.currentPage, numOfResults: pagination.numOfResults })
      }
    } catch (error) {
      console.error(error)
    }
    commit('SET_LOADING_CHAT_ROOM', false)
  },
  async fetchChatRoomFrom ({ state, commit }) {
    commit('SET_LOADING_CHAT_ROOM', true)
    try {
      const ChatService = new ChatServices(this)
      const { filterChatFrom } = state
      const fetchChatList = await ChatService.getChatListFrom(filterChatFrom)
      if (fetchChatList.data.meta.status === 200) {
        const { data, pagination } = fetchChatList.data
        const chatRooms = []
        data?.forEach((chat) => {
          chatRooms.push({ ...chat, chatHistory: [] })
        })
        commit('SET_SPESIFIC_CHAT_ROOM', chatRooms)
        state.chat.pagination = pagination
        commit('SET_SPESIFIC_FILTER_CHAT_ROOM', { page: pagination.currentPage, numOfResults: pagination.numOfResults })
      }
    } catch (error) {
      console.error(error)
    }
    commit('SET_LOADING_CHAT_ROOM', false)
  },
  changeFilterChatRoom ({ commit, dispatch }, filter) {
    commit('SET_FILTER_CHAT_ROOM', filter)
    dispatch('fetchChatRoom')
  },
  changeSpecificFilterRoom ({ commit, dispatch }, filter) {
    if (filter && filter.keyword && filter?.keyword !== '') {
      commit('RESET_CHAT')
    }
    commit('SET_SPESIFIC_FILTER_CHAT_ROOM', filter)

    dispatch('fetchChatRoomFrom')
  },
  setSelectedChatRoom ({ commit, dispatch }, ownerChat) {
    // const selectedIndexRoom = state.chat.chatRooms.findIndex(room => room.uid === uid)
    // const selectedChatRoom = state.chat.chatRooms[selectedIndexRoom]
    if (ownerChat) {
      commit('SET_SELECTED_CHAT', ownerChat)
      commit('SET_FILTER_CHAT_HISTORY', defaultState.filterChatHistory)
      commit('SET_SELECTED_CHAT_HISTORY_UID', ownerChat.uid)

      dispatch('fetchChatHistory', ownerChat)
    }
  },
  changeFilterChatHistory ({ commit, dispatch }, data) {
    commit('SET_FILTER_CHAT_HISTORY', data)
    dispatch('fetchChatHistory')
  },
  async fetchChatHistory  ({ state, commit }, ownerChat) {
    commit('SET_LOADING_CHAT_HISTORY', true)

    const chatHistory = state.conversationData || {}
    const uid = ownerChat ? ownerChat.uid : chatHistory.uid
    try {
      // const selectedChatRoomUid = state.selectedChatListUid
      const ChatService = new ChatServices(this)
      const payload = {
        ...state.filterChatHistory,
        roomUid: uid
      }
      const fetchHistoryChatList = await ChatService.getChatHistory(payload)

      if (fetchHistoryChatList.data.meta.status === 200) {
        const { data, pagination } = fetchHistoryChatList.data

        if (data.length === 0) {
          this.$notifier.showMessage({
            content: 'Chat Room not found',
            color: 'bg-danger',
            title: 'Error'
          })
        }

        commit('SET_FILTER_CHAT_HISTORY', { totalPage: pagination.numOfPages, page: pagination.currentPage, numOfResults: pagination.numOfResults })
        if (uid !== state.selectedChatUid) {
          commit('SET_SELECTED_CHAT_UID', uid)
          state.selectedChatListUid = uid
          commit('SET_CHAT_HISTORY', { ownerChat, chatHistory: data })
        } else {
          const parentChat = chatHistory
          commit('UPDATE_CHAT_HISTORY', { ownerChat: parentChat, chatHistory: data })
        }
      }
    } catch (error) {
      this.$notifier.showMessage({
        content: 'Error occured. Please try again later',
        color: 'bg-danger',
        title: 'Error'
      })
      console.error(error)
    }
    commit('SET_LOADING_CHAT_HISTORY', false)
  },
  async fetchSearchMessage  ({ state, commit }, payload) {
    state.searchMessageList = []
    try {
      commit('SET_IS_FETCHING_SEARCH_MESSAGE', true)
      const { filterSearchMessage } = state
      // const selectedChatRoomUid = state.selectedChatListUid
      const ChatService = new ChatServices(this)
      const { page, limit, order } = filterSearchMessage
      const { keyword, roomUid } = payload
      const params = { page, limit, keyword, order, roomUid }
      const fetchHistoryChatList = await ChatService.getChatHistory(params)

      if (fetchHistoryChatList.data.meta.status === 200) {
        const { data, pagination } = fetchHistoryChatList.data
        commit('ADD_SEARCH_MESSAGE_LIST', data)
        state.filterSearchMessage = { ...state.filterSearchMessage, totalPages: pagination.numOfPages }
      }
    } catch (error) {
      console.error(error)
    } finally {
      commit('SET_IS_FETCHING_SEARCH_MESSAGE', false)
    }
  },

  setMessageFromUserNotification ({ commit, state, dispatch }, data) {
    const chatRoom = state?.chat?.chatRooms
    const indexRoom = chatRoom?.findIndex(room => room.uid === data?.obj?.roomUid)
    const currentPath = this.app.context.route.path
    if (indexRoom !== -1) {
      commit('ADD_CHAT_HISTORY', data)
      return
    }

    if (data && (!currentPath || !currentPath.includes('search-chat'))) {
      if (data.obj.senderUid !== data.obj.room.ownerUid && currentPath.includes('unread-only')) {
        dispatch('setReadChatByUid', data.obj.roomUid)
      } else if (indexRoom === -1) {
        const { pagination } = state.chat
        // Check if the current path is 'unread-only' or 'lock-only'
        if (currentPath.includes('unread-only') || currentPath.includes('locked-only')) {
          // /Check the pagination state for the specific filter

          if (state.filterChatFrom.order === 'DESC') {
            // If the current order is DESC, insert the new chat card
            commit('ADD_CHAT_ROOM', data)
          } else if (pagination && pagination.currentPage === pagination.numOfPages) {
            // If we are on the last page, append the new chat card
            commit('ADD_CHAT_ROOM', data)
          }
        } else if (currentPath.includes('locked-by-me')) {
          if (data.lockedByUid === this.$cookies.get('uid')) {
            commit('ADD_CHAT_ROOM', data)
          }
        } else if (state.filterChatRoom.order === 'DESC') {
          // If the current order is DESC, insert the new chat card
          commit('ADD_CHAT_ROOM', data)
        } else if (pagination && pagination.currentPage === pagination.numOfPages) {
          // If we are on the last page, append the new chat card
          commit('ADD_CHAT_ROOM', data)
        }
      }
    }

    // if (data.obj.totalUnread) {
    //   commit('SET_UNREAD_COUNT', data.obj.totalUnread)
    // }
  },
  setMessageFromUser ({ commit, state }, data) {
    commit('ADD_CHAT_HISTORY', { ...data, roomUid: state.selectedChatListUid })
  },
  setInputChat ({ commit }, message) {
    commit('SET_INPUT_CHAT', { uid: `${moment().unix()}`, message, senderUid: this.$cookies.get('uid'), createdAt: moment().unix() })
  },
  setLockChat ({ state, commit }, ctx) {
    const spesificRoom = ['unread-only', 'locked-only', 'locked-by-me']
    const currentPath = this.app.context.route.path
    const order = spesificRoom.some(room => currentPath.includes(room)) ? state.filterChatFrom.order : state.filterChatRoom.order
    const currentOffset = spesificRoom.some(room => currentPath.includes(room)) ? state.filterChatFrom.offset : state.filterChatRoom.offset
    const { pagination } = state.chat
    // const orderBy = order === 'DESC' ? sortDescendingByDate : sortAscendingByDate

    if (ctx && (currentPath.includes('/locked-only') || currentPath.includes('/locked-by-me'))) {
      const chatList = state.chat.chatRooms
      const indexRoom = chatList?.findIndex(room => room.uid === ctx?.data?.uid)
      if (ctx && ctx.data.isLocked === 1) {
        let updateList = [...chatList]
        if (indexRoom === -1) {
          const addTolockedByMe = ctx.data.lockedByUid === this.$cookies.get('uid') && currentPath.includes('locked-by-me')
          if (currentPath.includes('/locked-only') || addTolockedByMe) {
            if (order === 'DESC' || (order === 'ASC' && currentOffset === pagination.numOfResults)) {
              updateList = [ctx.data, ...chatList]
            }
          }
        }

        state.chat = {
          ...state.chat,

          chatRooms: [...updateList]
          // chatRooms: updateList.map()
        }
      } else {
        const filterChat = chatList.filter(item => item.uid !== ctx.data.uid)
        state.chat = {
          ...state.chat,
          chatRooms: filterChat
        }
      }
    }
    // const dataRooms = [...state.chat.chatRooms]
    // const indexRoom = dataRooms.findIndex(room => room.uid === dataLock.uid)
    // const dataRoomSelectedUid = { ...dataRooms[indexRoom], ...dataLock, isLocked: dataLock.isLocked }
    // dataRooms[indexRoom] = dataRoomSelectedUid
    // commit('SET_SELECTED_CHAT', ctx.data)
    const { isLocked, lockedByName, lockedByUid, modifiedAt, uid, lastMessage } = ctx.data
    if (uid === state?.conversationData?.uid) {
      state.selectedChat = {
        ...state.selectedChat,
        isLocked,
        lastMessage,
        lockedByName,
        lockedByUid,
        modifiedAt,
        uid
      }
    }

    commit('SET_LOCK_CHAT', ctx.data)

    commit('SET_CHAT_HISTORY', { chatHistory: state?.conversationData?.chatHistory })
  },

  setReadChat ({ state, commit }, ctx) {
    if (ctx && ctx.flag === 'unread-only') {
      const chatList = state.chat.chatRooms
      const filterChat = chatList.filter(item => item.uid !== ctx.chat.uid)
      state.chat = {
        ...state.chat,
        chatRooms: filterChat
      }
    }
    const updateSeletedChat = {
      ...state.selectedChat,
      unread: 0
    }
    commit('SET_SELECTED_CHAT', updateSeletedChat)
    commit('SET_READ_CHAT', ctx.chat.uid)
    commit('SET_CHAT_HISTORY', { chatHistory: state?.conversationData?.chatHistory })
  },
  setUnreadChat ({ state, commit }, ctx) {
    if (ctx && ctx.flag.includes('unread-only')) {
      const dataRooms = [...state.chat.chatRooms]
      let updateChat = [...dataRooms]
      const indexRoom = dataRooms?.findIndex(room => room.uid === ctx?.data?.uid)
      if (indexRoom === -1) {
        updateChat = [ctx.chat, ...dataRooms]
      }
      state.chat = {
        ...state.chat,
        chatRooms: updateChat
      }
    }
    // const dataRooms = [...state.chat.chatRooms]
    // const indexRoom = dataRooms.findIndex(room => room.uid === ctx.chat.uid)
    // const dataRoomSelectedUid = { ...dataRooms[indexRoom], unread: 1 }

    const updateSeletedChat = {
      ...state.selectedChat,
      unread: 1
    }
    commit('SET_SELECTED_CHAT', updateSeletedChat)
    commit('SET_UNREAD_CHAT', ctx.chat.uid)
    commit('SET_CHAT_HISTORY', { chatHistory: state?.conversationData?.chatHistory })
  },
  setReadChatByUid ({ state, commit }, chatUid) {
    const chatList = state.chat.chatRooms
    const filterChat = chatList.filter(item => item.uid !== chatUid)

    state.chat = {
      ...state.chat,
      chatRooms: filterChat
    }

    const updateSeletedChat = {
      ...state.selectedChat,
      unread: 0
    }
    commit('SET_SELECTED_CHAT', updateSeletedChat)
    commit('SET_READ_CHAT', chatUid)
    commit('SET_CHAT_HISTORY', { chatHistory: state?.conversationData?.chatHistory })
  },
  clearChatHistory ({ state }) {
    state.conversationData = {
      ...state.conversationData,
      chatHistory: []
    }
  },
  // Template Chat
  async  fetchChatTemplate ({ state }) {
    try {
      state.chatTemplate.isFetchingTemplate = true
      const service = new ChatServices(this)
      const chatTemplateRes = await service.getChatTemplate(state.chatTemplateFilter)
      const { data, pagination } = chatTemplateRes.data
      state.chatTemplate = {
        ...state.chatTemplate,
        list: data,
        pagination
      }
    } catch (error) {
      console.error(error)
    } finally {
      state.chatTemplate.isFetchingTemplate = false
    }
  },
  setFilterTemplateChat ({ state, dispatch }, filterData) {
    state.chatTemplateFilter = {
      ...state.chatTemplateFilter,
      ...filterData
    }
    dispatch('fetchChatTemplate')
  }
}
export const mutations = {

  SET_BULK_CHAT_ROOM (state, chatList) {
    const merged = [...state.chat.chatRooms, ...chatList]

    const unique = Array.from(
      new Map(merged.map(item => [item.uid, item])).values()
    )

    state.chat = {
      ...state.chat,
      chatRooms: unique
    }
  },
  SET_SPESIFIC_CHAT_ROOM (state, chatList) {
    const merged = [...state.chat.chatRooms, ...chatList]

    const unique = Array.from(
      new Map(merged.map(item => [item.uid, item])).values()
    )

    state.chat = {
      ...state.chat,
      chatRooms: unique
    }
  },
  SET_FILTER_CHAT_ROOM (state, filter) {
    state.filterChatRoom = { ...state.filterChatRoom, ...filter }
  },
  SET_SPESIFIC_FILTER_CHAT_ROOM (state, filter) {
    state.filterChatFrom = {
      ...state.filterChatFrom,
      ...filter
    }
  },
  SET_LOADING_CHAT_ROOM (state, loading) {
    state.loadingChatRoom = loading
  },
  SET_SELECTED_CHAT_HISTORY_UID (state, uid) {
    state.selectedChatListUid = uid
  },
  RESET_SELECTED_CHAT_UID (state) {
    state.selectedChatListUid = null
  },
  SET_LOCK_CHAT (state, dataLock) {
    const dataRooms = [...state.chat.chatRooms]
    const indexRoom = dataRooms.findIndex(room => room.uid === dataLock.uid)
    const dataRoomSelectedUid = { ...dataRooms[indexRoom], ...dataLock, isLocked: dataLock.isLocked }
    dataRooms[indexRoom] = dataRoomSelectedUid
    state.chat = {
      ...state.chat,
      chatRooms: dataRooms
    }
  },
  SET_READ_CHAT (state, uid) {
    const dataRooms = [...state.chat.chatRooms]
    const indexRoom = dataRooms.findIndex(room => room.uid === uid)
    const dataRoomSelectedUid = { ...dataRooms[indexRoom], unread: 0 }
    dataRooms[indexRoom] = dataRoomSelectedUid
    state.chat = {
      ...state.chat,
      chatRooms: dataRooms
    }
  },
  SET_UNREAD_CHAT (state, uid) {
    const dataRooms = [...state.chat.chatRooms]
    const indexRoom = dataRooms.findIndex(room => room.uid === uid)
    const dataRoomSelectedUid = { ...dataRooms[indexRoom], unread: 1 }
    dataRooms[indexRoom] = dataRoomSelectedUid
    state.chat = {
      ...state.chat,
      chatRooms: dataRooms
    }
  },
  ADD_CHAT_ROOM (state, data) {
    const { room, caption, createdAt, isEmployee, message, otherMessage, replyId, roomUid, senderName, senderUid, type, uid, unread } = data.obj

    const { isLocked, label, lockedByName, lockedByUid, modifiedAt, modifiedBy, ownerName, ownerUid, createdBy, id } = room

    const newChat = {
      chat: {
        caption,
        createdAt,
        createdBy,
        // format,
        id,
        isEmployee,
        message,
        modifiedAt,
        modifiedBy,
        otherMessage,
        replyId,
        roomUid,
        senderName,
        senderUid,
        status: '',
        type,
        uid
      },
      chatHistory: [],
      isLocked,
      label,
      lastMessage: data.obj.message,
      lockedByName,
      lockedByUid,
      modifiedAt,
      ownerName,
      ownerUid,
      uid: roomUid,
      unread

    }
    const path = this.app.context.route.path
    const typeOrder = path.includes('unread-only') || path.includes('locked-only') ? state.filterChatFrom.order : state.filterChatRoom.order

    let listRoom
    if (typeOrder === 'DESC') {
      listRoom = [newChat, ...state.chat.chatRooms]
    } else {
      listRoom = [...state.chat.chatRooms, newChat]
    }
    state.chat = {
      ...state.chat,
      chatRooms: listRoom
    }
  },
  SET_LOADING_CHAT_HISTORY (state, loading) {
    state.loadingChatHistory = loading
  },
  ADD_SEARCH_MESSAGE_LIST (state, data) {
    state.searchMessageList = data
  },
  RESET_SEARCH_MESSAGE_LIST (state) {
    state.searchMessageList = []
  },
  SET_SEARCH_MESSAGE_KEYWORD (state, keyword) {
    state.searchMessageKeyword = keyword
  },
  RESET_SEARCH_MESSAGE_KEYWORD (state) {
    state.searchMessageKeyword = null
  },
  ADD_CHAT_HISTORY (state, ctx) {
    // update chat list
    const currentPath = this.app.context.route.path
    const dataRooms = [...state.chat.chatRooms]
    const indexRoom = dataRooms.findIndex(room => room.uid === ctx.obj.roomUid)
    let dataRoomSelectedUid = { ...dataRooms[indexRoom], chat: ctx.obj, modifiedAt: moment().unix() }
    // const unreadCount = dataRooms[indexRoom].unread

    // const readStatus = () => {
    //   if (unreadCount > 0 && ctx.obj.status === 'DELETED') {
    //     return unreadCount
    //   } else if (unreadCount > 0) {
    //     return ctx.obj.unread
    //   } else { return 0 }
    // }
    // const readStatus = unreadCount > 0 && ctx.obj.status === 'DELETED' ? unread: ctx.obj.unrea : 0

    dataRoomSelectedUid = { ...dataRoomSelectedUid, unread: ctx.obj.unread }
    // unread only page
    const orderFilter = currentPath.includes('unread-only') || currentPath.includes('locked-only') ? state.filterChatFrom.order : state.filterChatRoom.order

    const sortType = orderFilter === 'DESC' ? sortDescendingByDate : sortAscendingByDate

    if (ctx && currentPath.includes('unread-only')) {
      if (ctx?.obj?.status !== 'DELETED' && dataRooms[indexRoom].uid !== ctx.obj.roomUid) {
        // remove from list
        const filterChat = dataRooms.filter(item => item.uid !== ctx.obj.roomUid)
        state.chat = {
          ...state.chat,
          chatRooms: [...sortType('modifiedAt', filterChat)]
        }
      } else {
        dataRooms[indexRoom] = dataRoomSelectedUid

        state.chat = {
          ...state.chat,
          chatRooms: [...sortType('modifiedAt', dataRooms)]
        }
      }
    } else {
      dataRooms[indexRoom] = dataRoomSelectedUid

      state.chat = {
        ...state.chat,
        chatRooms: [...sortType('modifiedAt', dataRooms)]
      }
    }

    // update conversation

    if (state.conversationData?.chatHistory) {
      if (state.conversationData.uid === ctx.obj.roomUid) {
        const listConversation = state.conversationData?.chatHistory
        const replaceDeleteChat = listConversation?.filter(item => item.uid !== ctx.obj.uid)
        const updateConversation = [...replaceDeleteChat, ctx.obj]
        state.conversationData = {
          ...state.conversationData,
          chatHistory: updateConversation,
          unread: ctx.obj.unread

        }
      }
    }
  },
  SET_FILTER_CHAT_HISTORY (state, filter) {
    state.filterChatHistory = { ...state.filterChatHistory, ...filter }
  },
  SET_SELECTED_CHAT_UID (state, uid) {
    state.selectedChatUid = uid
  },
  REMOVE_SELECTED_CHAT_UID (state) {
    state.selectedChatUid = ''
  },
  // RESET_CHAT_HISTORY (state, chatRoomUid) {
  //   const dataRooms = [...state.chat.chatRooms]
  //   const indexRoom = dataRooms.findIndex(room => room.uid === chatRoomUid)
  //   const dataRoomSelectedUid = { ...dataRooms[indexRoom], chatHistory: [] }
  //   dataRooms[indexRoom] = dataRoomSelectedUid
  //   state.chat = {
  //     ...state.chat,
  //     chatRooms: [...dataRooms]
  //   }
  // },
  RESET_CHAT_HISTORY (state) {
    state.conversationData = {}
  },
  // SET_CHAT_HISTORY (state, { chatHistory, chatRoomUid }) {
  //   const dataRooms = [...state.chat.chatRooms]
  //   const indexRoom = dataRooms.findIndex(room => room.uid === chatRoomUid)
  //   const dataRoomSelectedUid = {
  //     ...dataRooms[indexRoom],
  //     chatHistory: sortAscendingByDate('createdAt', [...dataRooms[indexRoom].chatHistory, ...chatHistory])
  //   }
  //   dataRooms[indexRoom] = dataRoomSelectedUid
  //   state.chat = {
  //     ...state.chat,
  //     chatRooms: [...dataRooms]
  //   }
  // },
  SET_CHAT_HISTORY (state, { ownerChat, chatHistory }) {
    if (chatHistory) {
      const chat = state.selectedChat

      const conversation = {
        ...chat,
        chatHistory: sortAscendingByDate('createdAt', chatHistory)
      }
      state.conversationData = conversation
    }
  },
  UPDATE_CHAT_HISTORY (state, { ownerChat, chatHistory }) {
    if (chatHistory) {
      const chat = state.selectedChat
      const updateChat = [...chatHistory, ...state.conversationData.chatHistory]
      const conversation = {
        ...chat,
        chatHistory: sortAscendingByDate('createdAt', updateChat)
      }

      state.conversationData = conversation
    }
  },
  SET_INPUT_CHAT (state, data) {
    const dataRooms = [...state.chat.chatRooms]
    const indexChat = dataRooms.findIndex(room => room.uid === state.selectedChatListUid)
    const selectedRoom = dataRooms[indexChat]
    selectedRoom.chatHistory.push(data)
    dataRooms[indexChat] = { ...selectedRoom, chatHistory: sortAscendingByDate('createdAt', selectedRoom.chatHistory) }

    state.chat = {
      ...state.chat,
      chatRooms: [...dataRooms]
    }
  },
  SET_FILTER_CHAT_LIST (state, filterData) {
    state.filterChatList = filterData
  },
  SET_ATTACHMENT_FILE (state, file) {
    state.attachmentFile = file
  },
  SET_MESSAGE_UID_TO_REPLY (state, uid) {
    state.messageUidToReply = uid
  },
  SET_CONVERSATION_IS_LOCKED_BY_ME (state, status) {
    state.conversationIsLockedByMe = status
  },
  SET_CONVERSATION_IS_UN_LOCKED (state, status) {
    state.conversationIsUnLocked = status
  },
  SET_CONVESATION_LOCKED_BY_NAME (state, name) {
    state.conversationLockedByName = name
  },
  RESET_CHAT (state) {
    state.chat = {
      chatRooms: [],
      pagination: {}
    }
    state.conversationData = null
  },
  SET_SELECTED_CHAT (state, chat) {
    state.selectedChat = chat
    localStorage.setItem('selectedChat', JSON.stringify(chat))
  },
  SET_UNREAD_COUNT (state, count) {
    state.unreadCount = count
  },
  SET_IS_FETCHING_SEARCH_MESSAGE (state, status) {
    state.isFetchingSearchMessage = status
  }

}

export const getters = {
  getLoadingChatLoading: (state) => {
    return state.loadingChatRoom
  },

  getChatRooms: (state) => {
    return state.chat.chatRooms
  },
  getChatBySelectedUid: (state) => {
    const indexChat = state.chat.chatRooms.findIndex(room => room.uid === state.selectedChatListUid)
    const selectedRoom = state.chat.chatRooms[indexChat]

    if (selectedRoom) {
      return selectedRoom
    }
    return {}
  },
  getSelectedChatUid: (state) => {
    return state.selectedChatListUid
  },
  getFilterChatRoom: (state) => {
    return state.filterChatRoom
  },
  getFilterSpesificChat: (state) => {
    return state.filterChatFrom
  },
  getFilterChatHistory: (state) => {
    return state.filterChatHistory
  },
  getFileAttachment: (state) => {
    return state.attachmentFile
  },
  getMessageUidToReply: (state) => {
    return state.messageUidToReply
  },

  getConversationIsLockedByMe: (state) => {
    return state.conversationIsLockedByMe
  },
  getConversationIsUnLocked: (state) => {
    return state.conversationIsUnLocked
  },
  getConversationLockedByName: (state) => {
    return state.conversationLockedByName
  },
  getConversationData: (state) => {
    return state.conversationData
  },
  getLoadingHistory: (state) => {
    return state.loadingChatHistory
  },
  getUnreadCount: (state) => {
    return state.unreadCount
  },
  getSelectedChat: (state) => {
    return state.selectedChat
  },
  getSearchMessageList: (state) => {
    return state.searchMessageList
  },
  getSearchMessageKeyword: (state) => {
    return state.searchMessageKeyword
  },
  getPagination: (state) => {
    return state.chat.pagination
  },
  getChatTemplate: (state) => {
    return state.chatTemplate
  },
  getIsFetchingSearchMessage: (state) => {
    return state.isFetchingSearchMessage
  }

}

export default {
  namespaced: true,
  actions,
  state,
  getters,
  mutations
}
