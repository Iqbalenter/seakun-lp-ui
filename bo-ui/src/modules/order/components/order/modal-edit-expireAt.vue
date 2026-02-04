<template>
  <Modal :is-show="showModalEditReminder" :title="`Edit Reminder ${dataOrder.orderNumber}`" @onClose="onClose">
    <ValidationObserver v-slot="{ handleSubmit }">
      <div>
        <Field
          v-model="expiredAt"
          :value="expiredAt"
          label="Expired At"
          input-type="DatePicker"
          name="expiredAt"
          rules="required"
        />
      </div>
      <Input
        v-model="password"
        label="Enter Authentication Pin"
        class="mb-2"
        name="password"
        :error="error"
      />
      <div class="modal-footer justify-content-between">
        <Button
          @click="onClose"
        >
          Close
        </button>
        <Button
          type="button"
          variant="primary"
          :is-loading="isLoading"
          @click="handleSubmit(onSubmitEditReminder)"
        >
          Save changes
        </button>
      </div>
    </ValidationObserver>
  </Modal>
</template>

<script>
import { ValidationObserver, extend } from 'vee-validate'
import { required, min } from 'vee-validate/dist/rules'
import Button from 'components/button'
import { Modal } from 'components/modal'
import { Field } from 'components/field'
import Input from 'components/input/input'
import moment from 'moment'
import { authPin } from 'shared/constant/constant'
import { mapActions, mapGetters } from 'vuex'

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
  components: {
    ValidationObserver,
    Field,
    Button,
    Modal,
    Input
  },
  data: () => ({
    authPin,
    expiredAt: '',
    password: '',
    error: '',
    moment
  }),
  computed: {
    ...mapGetters({
      dataEditReminder: 'order/getEditReminder'
    }),
    dataOrder () {
      return this.dataEditReminder.data
    },
    isLoading () {
      return this.dataEditReminder.loading
    },
    showModalEditReminder () {
      return this.dataEditReminder.showModal
    }
  },
  watch: {
    showModalEditReminder () {
      if (this.dataOrder.expiredAt) {
        this.expiredAt = this.moment.unix(this.dataOrder.expiredAt).format('YYYY-MM-DD')
      }
    }
  },
  methods: {
    ...mapActions({
      fetchEditExpireAt: 'order/fetchEditExpireAt',
      setShowModalEditReminder: 'order/setShowModalEditReminder'
    }),
    onClose () {
      this.setShowModalEditReminder(false)
    },
    onSubmitEditReminder () {
      if (this.password === this.authPin.L1) {
        const { expiredAt } = this
        this.fetchEditExpireAt({ uid: this.dataOrder.uid, expiredAt })
      } else if (this.password === '') {
        this.error = 'Pin is required'
      } else {
        this.error = 'Wrong pin'
      }
    }
  }
}
</script>

<style>

</style>
