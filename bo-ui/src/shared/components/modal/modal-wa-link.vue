<template>
  <transition v-if="showModal" name="modal-wa-link">
    <div class="popup-wa-link shadow">
      <div class="d-flex justify-content-between w-100 py-1 pl-1">
        <h5 class="text-black">
          Generate Whatsapp Link
        </h5>
        <button type="button" class="close mb-2" @click="onClose">
          <span aria-hidden="true">×</span>
        </button>
      </div>
      <div class="chat-modal">
        <Row>
          <Column>
            <div>
              <input v-model="phoneNumber" type="text" placeholder="input phone number" class="phone-input">
            </div>
          </Column>
        </Row>
        <Row>
          <Column>
            <div>
              <textarea
                v-model="whatsappTemplate"
                placeholder="input whatsapp template"
                class="form-control my-2 w-100"
                rows="8"
              />
            </div>
            <div class="d-flex w-100">
              <Button :disabled="!phoneNumber || !whatsappTemplate" variant="primary" class="w-100 py-2" @click="generateLink">
                Generate & Copy
              </Button>
            </div>
          </Column>
        </Row>
      </div>
    </div>
  </transition>
</template>

<script>
import Button from 'components/button'
import { Modal } from 'components/modal'
import {
  Row,
  Column
} from 'components/grid/'

export default {
  name: 'ModalGenerateWaLink',
  components: {
    Button,
    Modal,
    Column,
    Row
  },
  props: {
    showModal: {
      type: Boolean,
      default: false
    }
  },
  data () {
    return {
      whatsappTemplate: '',
      phoneNumber: ''
    }
  },
  computed: {
    redirectToWhatsapp () {
      return `https://web.whatsapp.com/send?phone=${this.phoneNumber}&text=${encodeURIComponent(this.whatsappTemplate)}`
    }
  },
  methods: {
    generateLink () {
      const phone = this.phoneNumber
      const template = this.whatsappTemplate.split('\n').map(line => encodeURIComponent(line)).join('%0A')
      const link = `https://api.whatsapp.com/send?phone=${phone}&text=${template}`
      this.clickCopyHandler(link)
    },
    onClose () {
      this.whatsappTemplate = this.whatsappText
      this.$emit('onClose')
    },
    clickCopyHandler (value) {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(value).then(
          () => {
            this.$notifier.showMessage({ content: 'Copied to clipboard', color: 'bg-success', title: 'Success' })
          },
          err => console.error(err)
        )
      } else {
        this.fallbackCopyText(value)
      }
    },
    fallbackCopyText (value) {
      const textArea = document.createElement('textarea')
      textArea.value = value

      // Avoid scrolling to bottom
      textArea.style.top = '0'
      textArea.style.left = '0'
      textArea.style.position = 'fixed'

      document.body.appendChild(textArea)
      textArea.focus()
      textArea.select()

      try {
        const successful = document.execCommand('copy')
        if (successful) {
          this.$notifier.showMessage({ content: 'Copied to clipboard', color: 'bg-success', title: 'Success' })
        }
      } catch (err) {
        console.error('Fallback: Oops, unable to copy', err)
      }
      document.body.removeChild(textArea)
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
.phone-input {
  border: 1px lightgrey solid !important;
  border-radius: 5px !important;
  padding: 5px 12px !important;
}
.popup-wa-link {
  background-color: white;
  position: fixed;
  padding: 10px;
  border-radius: 10px;
  width: 400px;
  top: 120px;
  right: 20px;
  z-index: 1050;
}

.modal-wa-link-enter-active, .modal-wa-link-leave-active {
  transition: all .3s
}
.modal-wa-link-enter, .modal-wa-link-leave-to {
  opacity: 0;
  right: -500px;
}
</style>
