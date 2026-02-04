<template>
  <ValidationObserver v-slot="{ handleSubmit }">
    <Modal :is-show="isShow" title="Edit Notification" @onClose="onClose">
      <div>
        <SelectOptions
          v-model="notifPayload.type"
          :init-value="notifPayload.type"
          label="Type"
          input-type="SelectOptions"
          :data-list="broadcastTypes"
        />
        <Field
          v-model="notifPayload.title"
          :value="notifPayload.title"
          label="Title"
          type="text"
          name="title"
          rules="required"
          class="mt-2"
        />

        <ValidationProvider
          v-slot="{errors}"
          tag="div"
          rules="required"
          name="broadcastContent"
          class="form-group"
        >
          <label for="broadcast-content" class="d-block mt-3">Message</label>
          <textarea id="broadcast-content" v-model="notifPayload.content" class="form-control" rows="3" @input="updateCounter" />
          <p class="float-right">
            {{ contentCounter }}
          </p>
          <small v-if="errors" class="text-danger">{{ errors[0] }}</small>
        </ValidationProvider>

        <Field
          v-model="notifPayload.redirectUrl"
          :value="notifPayload.redirectUrl"
          label="External URL"
          type="text"
          name="externalURL"
          class="mt-2"
        />
      </div>
      <template #modal-footer>
        <div class="w-100 d-flex justify-content-between">
          <Button
            :disabled="isEditingNotif"
            @click="onClose"
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="primary"
            :is-loading="isEditingNotif"
            @click="handleSubmit(onEditNotif)"
          >
            Save
          </Button>
        </div>
      </template>
    </Modal>
  </Validationobserver>
</template>

<script>
import Modal from 'components/modal'
import { ValidationObserver, ValidationProvider, extend } from 'vee-validate'
import { required } from 'vee-validate/dist/rules'
import Button from 'components/button'
import SelectOptions from 'components/input/select-options'
import { Field } from 'components/field'
import NotificationService from '../../../services'

extend('required', {
  ...required,
  message: 'This field is required'
})

export default {
  components: {
    Modal,
    ValidationObserver,
    Button,
    Field,
    SelectOptions,
    ValidationProvider
  },
  props: {
    isShow: {
      type: Boolean,
      default: false
    },
    notif: {
      type: Object,
      default: () => {}
    }
  },
  data () {
    return {
      NotificationService,
      isEditingNotif: false,
      contentCounter: 0,
      notifPayload: {
        uid: '',
        title: '',
        content: '',
        redirectUrl: '',
        type: ''
      },
      broadcastTypes: [
        {
          text: 'Info',
          value: 'info'
        },
        {
          text: 'Article',
          value: 'article'
        },
        {
          text: 'Promo',
          value: 'promo'
        }
      ]
    }
  },
  watch: {
    notif: {
      handler (newVal) {
        if (newVal) {
          const { uid, title, content, redirectUrl, type } = newVal
          this.notifPayload = {
            uid, title, content, redirectUrl, type
          }
          this.updateCounter()
        }
      },
      immediate: true
    }
  },
  mounted () {
    this.NotificationService = new NotificationService(this)
  },
  methods: {
    async onEditNotif () {
      try {
        this.isEditingNotif = true
        if (this.notifPayload.redirectUrl && !this.notifPayload.redirectUrl.startsWith('https://')) {
          this.$notifier.showMessage({ content: 'External URL must start with https://', color: 'bg-danger', title: 'Invalid URL' })
          return
        }
        this.notifPayload = {
          ...this.notifPayload,
          category: this.notifPayload.type
        }
        const editRes = await this.NotificationService.editBroadcastNotif(this.notifPayload)
        if (editRes.status === 200) {
          this.$notifier.showMessage({
            content: 'Notification Successfully Updated',
            color: 'bg-success',
            title: 'Success'
          })
          this.$emit('refresh')
        }
      } catch (error) {
        console.error({ error })
      } finally {
        this.isEditingNotif = false
      }
    },
    onClose () {
      this.$emit('onClose')
    },
    updateCounter () {
      this.contentCounter = this.notifPayload.content.length
    }
  }

}
</script>
