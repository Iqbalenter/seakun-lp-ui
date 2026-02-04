
// import { API_CHAT_URL } from 'shared/constant/api.constant'
import httpRequest from 'helper/http/httpRequest'

class ChatServices {
  constructor (ctx) {
    this.ctx = ctx
    this.serviceApi = httpRequest(ctx, ctx.$apiUrls.API_CHAT_URL).serviceApi
  }

  getChatList (ctx) {
    const { page, limit, keyword } = ctx
    const params = {
      page, limit, keyword
    }
    const queryParams = new URLSearchParams(params).toString()
    return this.serviceApi.get(`/room?${queryParams}`)
  }

  getChatListFrom (ctx) {
    const { page, limit, keyword, isUnread, order, isLocked, offset, type, lockedBy } = ctx
    const params = {
      page, limit, keyword, isUnread, order, isLocked, offset, type, lockedBy
    }

    const queryParams = new URLSearchParams(params).toString()
    return this.serviceApi.get(`/user/room?${queryParams}`)
  }

  getChatHistory (ctx) {
    const queryParams = new URLSearchParams(ctx).toString()
    return this.serviceApi.get(`/user/history?${queryParams}`)
  }

  getChatTemplate (params) {
    const queryParams = new URLSearchParams(params).toString()
    return this.serviceApi.get(`user/chat-template?${queryParams}`)
  }

  getUnreadCount () {
    return this.serviceApi.get('/user/room/unread')
  }

  getCustomerChatRoom (customerUID) {
    return this.serviceApi.get(`user/room/customer/${customerUID}`)
  }

  getTemplateByUid (uid) {
    return this.serviceApi.get(`/user/chat-template/${uid}`)
  }

  createTemplate (payload) {
    return this.serviceApi.post('/user/chat-template', payload)
  }

  editTemplate ({ uid, formData }) {
    return this.serviceApi.patch(`/user/chat-template/${uid}`, formData)
  }
}

export default ChatServices
