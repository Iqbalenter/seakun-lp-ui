<template>
  <ValidationObserver v-slot="{ handleSubmit }">
    <Modal :is-show="isShow" title="Follow-Up User" @onClose="onClose">
      <div v-if="data && !isFetchingTemplate" class="chat-modal">
        <Row>
          <Column>
            <div class="d-flex">
              <div class="mr-2 ">
                User:
              </div>
              <div> {{ data.customer.name }} </div>
            </div>
            <div class="d-flex">
              <div class="mr-2">
                Order Number:
              </div>
              <div class="text-primary font-weight-bold">
                {{ data.orderNumber }}
              </div>
            </div>
          </Column>
        </Row>
        <Row>
          <Column class="mt-3">
            <AutoCompelete
              placeholder="Select Template"
              label="Template"
              :option="templateOptions"
              name="templateOption"
              @onSelect="onSelectTemplate"
            />
            <Field
              v-model="payload.subject"
              label="Subject"
              type="text"
              name="subject"
              rules="required"
              class="mt-3"
            />
            <div class="mt-3">
              <section class="body-label">
                <p>Body</p>
                <p class="copy-label" @click="copyBody">
                  Copy
                </p>
              </section>
              <Field
                v-model="payload.body"
                name="body"
                rules="required"

                input-type="TextArea"
              />
            </div>
          </Column>
        </Row>
      </div>
      <div v-else>
        <div class="shimmer" style="width: 100%; height: 220px; " />
      </div>
      <div class="button-chat-user d-flex w-100">
        <Button variant="outline-primary" class="w-100" :disabled="isLoading" @click="onClose">
          Cancel
        </Button>
        <Button variant="primary" class="w-100" :is-loading="isLoading" @click="handleSubmit(onSubmit)">
          Send
        </Button>
      </div>
    </Modal>
  </ValidationObserver>
</template>
<script>
import Button from 'components/button'
import { Modal } from 'components/modal'
import {
  Row,
  Column
} from 'components/grid/'
import AutoCompelete from 'components/dropdown/auto-complete.vue'
import { Field } from 'components/field'
import { ValidationObserver, extend } from 'vee-validate'
import { required } from 'vee-validate/dist/rules'
import { mapMutations } from 'vuex'
import OrderService from '../../services'
import { ORDER_STATUS } from '../../constant/referential'
import {
  WFU_TEMPLATE, REGISTERED_TEMPLATE,
  EXPIRED_TEMPLATE
} from '../../constant/follow-up-template'
extend('required', {
  ...required,
  message: 'This field is required'
})

export default {
  name: 'ModalChatUser',
  components: {
    ValidationObserver,
    Button,
    Modal,
    Column,
    Row,
    AutoCompelete,
    Field
  },
  props: {
    isShow: {
      type: Boolean,
      default: false
    },
    data: {
      type: Object,
      default: () => {}
    }
  },
  data () {
    return {
      OrderService,
      ORDER_STATUS,
      isFetchingTemplate: true,
      isLoading: false,
      payload: {
        subject: '',
        body: ''
      },
      templateOptions: []
    }
  },
  mounted () {
    this.OrderService = new OrderService(this)
    this.getTemplateChat()
  },
  methods: {
    WFU_TEMPLATE,
    REGISTERED_TEMPLATE,
    EXPIRED_TEMPLATE,
    ...mapMutations({
      UPDATE_FOLLOW_UP_COUNT_BY_ID: 'order/UPDATE_FOLLOW_UP_COUNT_BY_ID'
    }),
    onClose () {
      this.$emit('onClose')
    },
    async getTemplateChat () {
      try {
        this.isFetchingTemplate = true
        const { uid } = this.data
        const getRes = await this.OrderService.getTemplateChat(uid)
        if (getRes.status === 200) {
          const { data } = getRes.data
          this.messageTemplateData = data.whatsappTemplate
          const chatTemplate = this.defaultTemplate(data.whatsappTemplate)
          this.initTemplate(chatTemplate)
          this.payload.subject = this.subjectEmail
        }
      } catch (error) {
        console.error({ error })
      } finally {
        this.isFetchingTemplate = false
      }
    },
    initTemplate (defaultTemplate) {
      const orderStatus = this.data?.status?.refId
      const { name } = this.data?.customer
      const { providerName } = this.data.packageVariant
      const paymentLink = this.data.payment?.paymentData
      const templateParams = {
        name,
        providerName,
        paymentLink
      }
      if (orderStatus) {
        if (orderStatus === ORDER_STATUS.WAITING_FOR_FOLLOWUP) {
          const templateList = Object.values(this.WFU_TEMPLATE(templateParams))
          this.templateOptions = [defaultTemplate, ...templateList]
        }
        if (orderStatus === ORDER_STATUS.REGISTERED) {
          const templateList = Object.values(this.REGISTERED_TEMPLATE(templateParams))
          this.templateOptions = [defaultTemplate, ...templateList]
        }
        if (orderStatus === ORDER_STATUS.PENDING) {
          const templateList = Object.values(this.EXPIRED_TEMPLATE(templateParams))
          this.templateOptions = templateList
        }
      }
    },
    defaultTemplate (message) {
      const orderStatus = this.data?.status?.refId
      const pakckageName = this.data.package.name
      const { providerName } = this.data.packageVariant

      if (orderStatus === ORDER_STATUS.REGISTERED) {
        return {
          key: 'Default Template',
          title: `Konfirmasi Pemesanan ${providerName} Kakak Sudah Kami Terima - Seakun.id`,
          value: message

        }
      }
      if (orderStatus === ORDER_STATUS.WAITING_FOR_FOLLOWUP) {
        return {
          key: 'Default Template',
          title: `Berlangganan ${providerName} Paket ${pakckageName} - Seakun.id`,
          value: message
        }
      }
    },
    onSelectTemplate (data) {
      this.payload = {
        body: data.value,
        subject: data.title
      }
    },
    async onSubmit () {
      try {
        this.isLoading = true
        const { data, payload } = this
        const followUpRes = await this.OrderService.followUpByOrderId(data.uid, payload)
        if (followUpRes.status === 200) {
          this.$notifier.showMessage({ content: 'Succesfully send followup message ', color: 'bg-success', title: 'Success' })
          this.$activityTracker.add(`Follow up order ${data?.orderNumber}`)
          this.UPDATE_FOLLOW_UP_COUNT_BY_ID(data.uid)
          this.onClose()
        }
      } catch (error) {
        const message = error?.response?.data?.message || 'Error Occured, please Try Again Later'
        this.$notifier.showMessage({ content: message, color: 'bg-danger', title: 'Broadcast failed' })
        console.error({ error })
      } finally {
        this.isLoading = false
      }
    },
    copyBody () {
      const text = this.payload.body
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(
          () => {
            this.$notifier.showMessage({ content: 'Copied to clipboard', color: 'bg-success', title: 'Success' })
          },
          err => console.error(err)
        )
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.chat-modal{
    border-radius: 4px;
    color: #2D2D2D;
}
.chat-message-content {
    background: #FFFFFF;
/* Brand/Green */
    border: 1px solid #8DCABE;
    box-sizing: border-box;
    border-radius: 8px;
    padding: 4px;
    margin: 16px 0px;
    font-size: 16px;

}
.button-chat-user {
    padding : 10px 4px;
    gap:20px
}
.body-label{
  padding: 0px;
  margin: 0px;
  display: flex;
  justify-content: space-between;
  margin-bottom: -30px;
}
.copy-label{
  color: #08a081;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;

}

</style>
