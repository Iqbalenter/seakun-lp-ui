<template>
  <div>
    <Modal :is-show="showModal" title="Create Contact" @onClose="onChangeModalCreate">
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
            v-model="dataFormContact.type"
            input-type="SelectOptions"
            :data-list="typeList"
            label="Type"
            name="type"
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
              @click="onChangeModalCreate"
            >
              Close
            </Button>
            <Button
              type="button"
              variant="primary"
              :is-loading="isLoading"
              @click="handleSubmit(onSubmitCreateContact)"
            >
              Create Contact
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
  name: 'ModalCreate',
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
    typeList: [
      {
        text: 'Reminder',
        value: 'reminder'
      }
    ],
    dataFormContact: {
      platform: '',
      value: '',
      redirectUrl: '',
      isActive: 1,
      type: 'reminder'
    }
  }),
  methods: {
    onChangeModalCreate () {
      this.$emit('onChangeModalCreate')
    },
    onSubmitCreateContact () {
      const { dataFormContact: { platform, value, redirectUrl, isActive, type } } = this
      this.$emit('onSubmitCreateContact', { platform, value, redirectUrl, isActive, type })
    }
  }
}
</script>
