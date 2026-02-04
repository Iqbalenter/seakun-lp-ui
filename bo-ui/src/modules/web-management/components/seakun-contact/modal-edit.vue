<template>
  <div>
    <Modal :is-show="showModal" title="Edit Contact" @onClose="onChangeModalEdit">
      <ValidationObserver v-slot="{ handleSubmit }">
        <div>
          <Field
            v-model="dataFormContact.platform"
            input-type="SelectOptions"
            :data-list="platformList"
            label="Platform"
            name="platform"
          />
          <Field
            v-model="dataFormContact.value"
            label="Value"
            name="value"
            rules="required"
          />
          <Field
            v-model="dataFormContact.redirectUrl"
            label="Redirect URL"
            name="redirectUrl"
            rules="required"
          />
          <Toggle
            v-model="dataFormContact.isActive"
            name="isActive"
            label="Is Active"
            :true-value="1"
            :false-value="0"
            :checked="dataFormContact.isActive === 1"
          />
          <div class="modal-footer justify-content-between">
            <Button
              :disabled="isLoading"
              @click="onChangeModalEdit"
            >
              Close
            </Button>
            <Button
              type="button"
              variant="primary"
              :is-loading="isLoading"
              @click="handleSubmit(onSubmitEditContact)"
            >
              Edit Contact
            </Button>
          </div>
        </div>
      </ValidationObserver>
    </Modal>
  </div>
</template>

<script>
import { ValidationObserver, extend } from 'vee-validate'
import { required } from 'vee-validate/dist/rules'
import Button from 'components/button'
import { Modal } from 'components/modal'
import Toggle from 'components/input/togle'
import { Field } from 'components/field'

extend('required', {
  ...required,
  message: 'This field is required'
})

export default {
  name: 'ModalEdit',
  components: {
    ValidationObserver,
    Field,
    Button,
    Modal,
    Toggle
  },
  props: {
    showModal: {
      type: Boolean,
      default: false
    },
    isLoading: {
      type: Boolean,
      default: false
    },
    dataContact: {
      type: Object,
      default: () => {}
    }
  },
  data: () => ({
    platformList: [
      {
        text: 'Whatsapp',
        value: 'wa'
      },
      {
        text: 'Instagram',
        value: 'instagram'
      },
      {
        text: 'Email',
        value: 'email'
      },
      {
        text: 'Linkedin',
        value: 'linkedin'
      },
      {
        text: 'Twitter',
        value: 'twitter'
      }
    ],
    dataFormContact: {
      uid: '',
      platform: '',
      value: '',
      redirectUrl: '',
      isActive: 1
    }
  }),
  watch: {
    showModal (val) {
      if (val) {
        this.getDataContact(this.dataContact)
      }
    }
  },
  methods: {
    onChangeModalEdit () {
      this.$emit('onChangeModalEdit')
    },
    onSubmitEditContact () {
      const { dataFormContact: { uid, platform, value, redirectUrl, isActive } } = this
      this.$emit('onSubmitEditContact', { uid, platform, value, redirectUrl, isActive })
    },
    getDataContact (data) {
      this.dataFormContact = {
        uid: data.uid,
        platform: data.platform,
        value: data.value,
        redirectUrl: data.redirectUrl,
        isActive: data.isActive
      }
    }
  }
}
</script>
