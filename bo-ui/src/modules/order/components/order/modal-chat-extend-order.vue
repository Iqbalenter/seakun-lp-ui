<template>
  <Modal :is-show="chatData.showModal" size="xl" title="Chat User" @onClose="onClose">
    <div v-if="dataOrder.uid" class="chat-modal">
      <Row>
        <Column>
          <div class="d-flex">
            <div class="mr-2">
              Order:
            </div>
            <div> {{ dataOrder.orderNumber }} </div>
          </div>
          <div class="d-flex">
            <div class="mr-2">
              Email:
            </div>
            <div> {{ dataOrder.email }} </div>
          </div>
          <div class="d-flex">
            <div class="mr-2">
              Phone:
            </div>
            <div role="button" class="text-primary font-weight-bold" @click="clickCopyHandler(dataOrder.phoneNumber)">
              {{ dataOrder.phoneNumber }}
            </div>
          </div>
        </Column>
      </Row>
      <Row>
        <Column>
          <div>
            <textarea
              v-model="chatPayload.message"
              class="form-control my-2 w-100"
              rows="8"
            />
          </div>
          <div class="d-flex w-100">
            <Button variant="primary" class="w-100" @click="clickCopyHandler(chatPayload.message)">
              Copy Text
            </Button>
          </div>
        </Column>
      </Row>
    </div>
    <div v-else>
      <div class="shimmer" style="width: 100%; height: 220px;" />
    </div>
    <div class="button-chat-user d-flex w-100">
      <Button :is-loading="isLoading" variant="outline-primary" class="w-100" @click="onSendMessage">
        Send Message via App
      </Button>
    </div>
  </Modal>
</template>

<script>
import Button from 'components/button'
import { Modal } from 'components/modal'
import {
  Row,
  Column
} from 'components/grid/'
import { phoneNumberDisplay } from 'helper/utils/phoneNumber'
// import OrderService from '../../services'
import { mapGetters, mapActions } from 'vuex'
import ChatService from '../../services/chat'

export default {
  name: 'ModalChatUser',
  components: {
    Button,
    Modal,
    Column,
    Row
  },
  props: {
    showModalChat: {
      type: Boolean,
      default: false
    },
    selectedOrder: {
      type: Object,
      default: () => {}
    }

  },
  data () {
    return {
    //   OrderService,
      ChatService,
      //   isFetchingTemplate: true,
      chatPayload: {},
      isLoading: false
    }
  },
  computed: {
    ...mapGetters({
      chatData: 'order/getChatExtend'
    }),
    dataOrder () {
      return this.chatData.data
    }
  },
  watch: {
    chatData: {
      handler (newVal) {
        if (newVal) {
          this.chatPayload = {
            ownerUid: newVal.data.customerUid,
            message: this.finalChatMessage(newVal.data.template)
          }
        }
      },
      immediate: true
    }
  },
  mounted () {
    // this.OrderService = new OrderService(this)
    this.ChatService = new ChatService(this)
  },
  methods: {
    ...mapActions({
      setChatData: 'order/setDataChatExtend'
    }),
    phoneNumberDisplay,
    clickCopyHandler (value) {
      this.$emit('clickCopyHandler', value)
    },
    onClose () {
    //   this.whatsappTemplate = this.whatsappText
      this.$emit('onClose')
      this.setChatData({ isShow: false, data: {} })
    },
    // async getTemplateChat () {
    //   try {
    //     this.isFetchingTemplate = true
    //     this.chatData = {}
    //     const { uid } = this.dataOrder
    //     const getRes = await this.OrderService.getTemplateChat(uid)
    //     if (getRes.status === 200) {
    //       const { data } = getRes.data
    //       this.chatData = data
    //     }
    //   } catch (error) {
    //     console.error({ error })
    //   } finally {
    //     this.isFetchingTemplate = false
    //   }
    // },
    async onSendMessage () {
      try {
        this.isLoading = true
        // const payload = {
        //   ownerUid: this.dataOrder.customerUid,
        //   message: this.chatData.whatsappTemplate
        // }
        const sendRes = await this.ChatService.sendMessage(this.chatPayload)
        if (sendRes.status === 200) {
          this.$notifier.showMessage({ content: 'Message sent successfully', color: 'bg-success', title: 'Success' })
          this.onClose()
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
        console.error({ error })
      } finally {
        this.isLoading = false
      }
    },
    finalChatMessage (data) {
      const device = this.selectedOrder.profileDevice
      const message = data
      const providerSlug = this.selectedOrder?.packageVariant?.providerSlug
      if (providerSlug !== 'capcut') {
        return message
      }

      if (!message) { return '' }
      const SPLITTER = '==========================================='
      const splitIndex = message.indexOf(SPLITTER)

      if (splitIndex === -1) {
        return message
      }

      const headerFromApi = message.slice(0, splitIndex).trim()
      const bodyFromApi = message.slice(splitIndex).trim()

      const nameMatch = headerFromApi.match(/Halo\s+kak\s+(.+?),/i)
      const userName = nameMatch ? nameMatch[1] : null
      const greeting = userName ? `Halo kak ${userName},` : 'Halo kak,'

      if (!device || device.trim() === '') {
        const nullHeader = `${greeting}
Akun CapCut kamu sudah kami buatkan. Saat ini, data perangkat Anda belum tersedia.
Untuk informasi kredensial, silakan menghubungi admin.

`

        return `${nullHeader}${bodyFromApi}`
      }

      if (device === 'desktop') {
        const desktopHeader = `${greeting}
Akun CapCut kamu sudah kami buatkan. Khusus untuk User Desktop, kebutuhan saat login bisa mengisi form https://bit.ly/JanjianLogin, admin kami akan membantu proses login.

`

        return `${desktopHeader}${bodyFromApi}`
      }

      return message
    }
  }
}
</script>

<style lang="scss" scoped>
.chat-modal{
    background: #F4F9F8;
    border-radius: 4px;
    color: #2D2D2D;
    padding : 12px 8px;
}
.chat-message-content {
    background: #FFFFFF;
    border: 1px solid #8DCABE;
    box-sizing: border-box;
    border-radius: 8px;
    padding: 4px;
    margin: 16px 0px;
    font-size: 16px;
}
.button-chat-user {
    padding : 10px 4px
}
</style>
