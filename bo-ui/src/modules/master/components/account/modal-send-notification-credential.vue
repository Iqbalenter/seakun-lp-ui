<template>
  <div>
    <Modal :is-show="showModalSendNotification" size="modal-xl" title="Send  Notification Account Credential" @onClose="$emit('onClose')">
      <ValidationObserver v-slot="{ handleSubmit }">
        <div>
          <Row>
            <Column class="col-sm-6">
              <Field
                v-model="template"
                :value="template"
                input-type="SelectOptions"
                :data-list="PUSH_NOTIFICATION_TEMPLATE"
                label="Template Message"
                name="template_message"
              />
              <Field
                v-model="formPushNotification.title"
                :value="formPushNotification.title"
                label="Title"
                name="title"
                rules="required"
              />
              <Field
                v-if="reminderChannel.email === 1"
                v-model="formPushNotification.emailContent"
                :value="formPushNotification.emailContent"
                input-type="TextArea"
                label="Email Content"
                rules="required"
                name="emailContent"
              />
              <Field
                v-if="reminderChannel.app === 1"
                v-model="formPushNotification.chatContent"
                :value="formPushNotification.chatContent"
                input-type="TextArea"
                label="Chat Content"
                rules="required"
                name="chatContent"
              />
            </Column>
            <Column class="col-sm-6">
              <div class="mt-3 mb-2">
                <p class="togle-title">
                  Notif Channel
                </p>
                <Toggle
                  v-model="reminderChannel.email"
                  name="reminderEmail"
                  label="Email"
                  :true-value="1"
                  :false-value="0"
                />
                <Toggle
                  v-model="reminderChannel.app"
                  name="reminderApp"
                  label="App"
                  :true-value="1"
                  :false-value="0"
                />
              </div>
              <div class="mt-3">
                <p class="togle-title">
                  Member Notification List
                </p>
                <div class="list__wrapper">
                  <li v-for="(member,memberIdx) in members" :key="memberIdx" class="member-name">
                    {{ memberIdx + 1 }}.  {{ member.name }}
                  </li>
                </div>
              </div>
            </Column>
          </Row>
          <div class="modal-footer justify-content-between">
            <Button
              @click="$emit('onClose')"
            >
              Close
            </Button>
            <Button
              type="button"
              variant="primary"
              @click="handleSubmit(onSubmitSendNotification)"
            >
              Send Notification
            </Button>
          </div>
        </div>
      </ValidationObserver>
    </Modal>
  </div>
</template>

<script>
import { ValidationObserver, extend } from 'vee-validate'
import { required, min } from 'vee-validate/dist/rules'
import Button from 'components/button'
import { Modal } from 'components/modal'
import {
  Row,
  Column
} from 'components/grid/'
import { Field } from 'components/field'
import { PUSH_NOTIFICATION_TEMPLATE } from 'master/constants/referential'
import Toggle from 'components/input/togle'
import MasterService from 'master/services'

extend('min', {
  ...min,
  params: ['length'],
  message: 'The {_field_} field must have at least {length} characters'
})
extend('required', {
  ...required,
  message: 'This field is required'
})

export default {
  name: 'ModalCreat',
  components: {
    ValidationObserver,
    Field,
    Button,
    Modal,
    Row,
    Column,
    Toggle

  },
  props: {
    showModalSendNotification: {
      type: Boolean,
      default: false
    },
    dataAccount: {
      type: Object,
      default: () => ({})
    },
    members: {
      type: Array,
      default: () => []
    }
  },
  data: () => ({
    MasterService,
    PUSH_NOTIFICATION_TEMPLATE,
    error: {
      isError: false,
      message: 'This field is required'
    },
    template: {},
    formPushNotification: {
      uid: '',
      title: '',
      emailContent: '',
      chatContent: '',
      memberList: []
    },
    defaultFormPushNotification: {
      uid: '',
      title: '',
      emailContent: '',
      chatContent: '',
      memberList: []
    },
    reminderChannel: {
      app: 1,
      email: 1
    }
  }),
  computed: {
    credentialInfo () {
      const isNetfflix = this.dataAccount?.providerSlug === 'netflix'
      const isChatGPT = this.dataAccount?.providerSlug === 'chat-gpt-plus'
      const userName = this.dataAccount?.email?.email
      const password = this.dataAccount?.password
      let additionalInfo = ''
      const credentials = `
      
Username: ${userName}
Password: ${password}
      `
      if (isNetfflix) {
        additionalInfo = `
*NOTE*:
Tidak perlu khawatir untuk watchlist & download kakak masih tetap aman karna Profile & PIN masih sama dengan sebelumnya
Terima kasih`
      } else if (isChatGPT) {
        additionalInfo = `
Kami mohon juga untuk menginformasikan nama folder project milik kakak, agar ketika kami melakukan pembersihan folder, file milik kakak tidak ikut terhapus.
*Apabila tidak ada konfirmasi nama folder, maka folder yang tidak sesuai dengan nama orderan akan dihapus.*

Terima kasih atas pengertiannya 🙏`
      } else {
        additionalInfo = `
Terimakasih`
      }
      return credentials + additionalInfo
    }
  },
  watch: {
    template (value) {
      const isChatGPT = this.dataAccount?.providerSlug === 'chat-gpt-plus'
      const template = value?.message
      const slug = value?.slug
      let chatContent = template ? template + this.credentialInfo : template

      if (isChatGPT && slug === 'credential') {
        chatContent = value?.GPTMessage + this.credentialInfo
      }

      this.formPushNotification.title = value.title?.replace('*nameProvider*', this.dataAccount.providerName)
      this.formPushNotification.emailContent = template?.replace('*nameProvider*', this.dataAccount.providerName)
      this.formPushNotification.chatContent = chatContent?.replace('*nameProvider*', this.dataAccount.providerName)
    },

    showModalSendNotification (newValue) {
      if (newValue) {
        this.reminderChannel.app = 1
        this.reminderChannel.email = 1
        this.resetForm()
      }
    }
  },
  mounted () {
    this.MasterService = new MasterService(this)
  },
  methods: {
    resetForm () {
      const memberList = this.members?.filter(member =>
        typeof member.name === 'string' && member.name.trim() !== '' && member.name.trim() !== '-'
      ).map(m => ({ ...m, sendApp: 1, sendEmail: 1 }))
      this.formPushNotification = { ...this.defaultFormPushNotification, memberList }
      this.template = {}
    },
    onSubmitSendNotification () {
      const selectedMembers = this.members
      if (selectedMembers.length === 0) {
        this.$notifier.showMessage({ content: 'Please select at least one member to receive the notification.', color: 'bg-danger', title: 'Error' })
        return
      }

      const { uid: accountUid } = this.dataAccount
      const { title, emailContent, chatContent } = this.formPushNotification
      const accountMembers = selectedMembers.map((member) => {
        return {
          accountGroupUid: member.uid,
          notifChannels: [
            this.reminderChannel.app === 1 && 'app',
            this.reminderChannel.email === 1 && 'email'
          ].filter(Boolean)
        }
      })

      const payload = {
        accountUid,
        emailContent: {
          subject: title,
          body: emailContent
        },
        pushNotifContent: {
          type: 'info',
          category: 'info',
          title,
          content: chatContent
        },
        accountMembers
      }
      this.formPushNotification.uid = this.dataAccount.uid

      this.$emit('onSubmitSendNotification', payload)
    }
  }
}

</script>

  <style scoped>
  .togle-title{
    font-size: 16px;
    color: #2d2d2d;
    font-weight: 500;
    padding: 0px;
    margin: 0px 0px 8px;
  }
  .member-name{
    font-size: 16px;
     color: #08a081;
     font-weight: 700;
     text-transform: capitalize;
     list-style: none;
  }
.list__wrapper > * + * {
  margin-top: 12px;
}
  </style>
