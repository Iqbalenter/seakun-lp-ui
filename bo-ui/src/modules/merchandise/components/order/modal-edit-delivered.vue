<template>
  <ValidationObserver v-slot="{ handleSubmit }">
    <Modal :is-show="showModal" :title="`Set ${dataOrder.orderNumber} to Delivered`" @onClose="onClose">
      <div>
        <Field
          v-model="deliveredAt"
          :value="deliveredAt"
          label="Delivered At"
          input-type="DatePicker"
          name="deliveredAt"
          rules="required"
        />
      </div>
      <template #modal-footer>
        <div class="w-100 d-flex justify-content-between">
          <Button
            :disabled="isLoading"
            @click="onClose"
          >
            Close
          </button>
          <Button
            type="button"
            variant="primary"
            :is-loading="isLoading"
            @click="handleSubmit(onSubmitSetStatusDelivered)"
          >
            Submit
          </button>
        </div>
      </template>
    </Modal>
  </ValidationObserver>
</template>

<script>
import { ValidationObserver, extend } from 'vee-validate'
import { required } from 'vee-validate/dist/rules'
import Button from 'components/button'
import { Modal } from 'components/modal'
import { Field } from 'components/field'
import moment from 'moment'

extend('required', {
  ...required,
  message: 'This field is required'
})

export default {
  components: {
    ValidationObserver,
    Field,
    Button,
    Modal
  },
  props: {
    dataOrder: {
      type: Object,
      default: () => {}
    },
    isLoading: {
      type: Boolean,
      default: false
    },
    showModal: {
      type: Boolean,
      default: false
    }
  },
  data: () => ({
    deliveredAt: moment().format('YYYY-MM-DD HH:mm:ss')
  }),
  methods: {
    onClose () {
      this.$emit('onClose')
    },
    onSubmitSetStatusDelivered () {
      const payload = {
        uid: this.dataOrder.uid,
        deliveredAt: moment(this.deliveredAt, 'YYYY-MM-DD HH:mm:ss').unix()
      }
      this.$emit('onSubmitSetStatusDelivered', payload)
    }
  }
}
</script>

  <style>

  </style>
