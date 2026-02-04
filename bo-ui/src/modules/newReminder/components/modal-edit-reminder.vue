<template>
  <ValidationObserver v-slot="{ handleSubmit }">
    <Modal :is-show="show" title="Create New Blog Post" @onClose="onClose">
      <div>
        <Field
          v-model="payload.name"
          :value="payload.name"
          label="Name"
          type="text"
          name="name"
          rules="required"
        />
        <Field
          v-model="payload.email"
          :value="payload.email"
          label="Email"
          type="text"
          name="email"
          rules="required"
        />
        <Field
          v-model="payload.newPhoneNumber"
          :value="payload.newPhoneNumber"
          label="Phone Number"
          type="text"
          name="phoneNumber"
          rules="required"
        />
        <Field
          v-model="payload.template"
          :value="payload.template"
          label="Template"
          input-type="text-area"
          name="template"
          rules="required"
        />
        <Togle
          v-model="payload.isDone"
          name="Done"
          :checked="payload.isDone === 1"
          label="Done"
        />
      </div>
      <template #modal-footer>
        <div class="w-100 d-flex justify-content-between">
          <Button
            :disabled="isLoading"
            @click="onClose"
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="primary"
            :is-loading="isLoading"
            :disabled="isLoading"
            @click="handleSubmit(onSaveEditReminder)"
          >
            Save
          </Button>
        </div>
      </template>
    </Modal>
  </ValidationObserver>
</template>

<script>
import { ValidationObserver, extend } from 'vee-validate'
import { required } from 'vee-validate/dist/rules'
import Button from 'components/button'
import Modal from 'components/modal'
import { Field } from 'components/field'
import { Togle } from 'components/input'

extend('required', {
  ...required,
  message: 'This field is required'
})

export default {
  name: 'ModalEditReminder',
  components: {
    ValidationObserver,
    Field,
    Button,
    Modal,
    Togle
  },
  props: {
    show: {
      type: Boolean,
      default: false
    },
    data: {
      type: Object,
      default: () => ({})
    },
    isLoading: {
      type: Boolean,
      default: false
    }
  },
  data () {
    return {
      payload: {
        isDone: 1,
        newPhoneNumber: '',
        name: '',
        template: '',
        email: ''
      }
    }
  },
  watch: {
    show: {
      handler (val) {
        if (val) {
          this.payload = {
            isDone: this.data.isDone,
            newPhoneNumber: this.data.phoneNumber,
            email: this.data.email,
            name: this.data.name,
            template: this.data.template
          }
        }
      }

    }
  },
  methods: {
    onClose () {
      this.$emit('onClose')
    },
    onSaveEditReminder () {
      const payload = this.buildPayload()
      if (Object.keys(payload).length === 0) {
        this.onClose()
        return
      }
      this.$emit('onSaveEditReminder', payload)
    },
    buildPayload () {
      const payload = {}
      const fieldMap = {
        newPhoneNumber: 'phoneNumber'
      }

      Object.keys(this.payload).forEach((key) => {
        const compareKey = fieldMap[key] || key
        const newValue = this.payload[key]
        const oldValue = this.data[compareKey]

        if (newValue !== oldValue) {
          payload[key] = newValue
        }
      })

      return payload
    }

  }
}
</script>

  <style>
  .checkbox-lg {
    transform : scale(1.5);
  }
  </style>
