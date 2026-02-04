// import { API_CHAT_URL } from 'shared/constant/api.constant'
import httpRequest from 'helper/http/httpRequest'

class ChatService {
  constructor (ctx) {
    this.ctx = ctx
    this.serviceApi = httpRequest(ctx, ctx.$apiUrls.API_CHAT_URL).serviceApi
  }

  sendMessage (payload) {
    return this.serviceApi.post('/send-messsage', payload)
  }
}

export default ChatService
