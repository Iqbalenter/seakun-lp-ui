<template>
  <ValidationObserver v-slot="{ handleSubmit }">
    <Modal :is-show="isShow" title="Order Migration" @onClose="onClose">
      <div>
        <Field
          v-model="form.fromCustomerEmail"
          :value="form.fromCustomerEmail"
          type="text"
          label="From Email"
          name="fromEmail"
          rules="required"
        />
        <Field
          v-model="form.toCustomerEmail"
          :value="form.toCustomerEmail"
          type="text"
          label="To Email"
          name="toEmail"
          rules="required"
        />
      </div>
      <template #modal-footer>
        <div class="w-100 d-flex justify-content-between">
          <Button
            @click="onClose"
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="primary"
            :is-loading="isOrderMigrating"
            @click="handleSubmit(onClickMigrate)"
          >
            Migrate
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
import { Modal } from 'components/modal'
import { Field } from 'components/field'
extend('required', {
  ...required,
  message: 'This field is required'
})
export default {
  components: {
    ValidationObserver,
    Button,
    Field,
    Modal
  },
  props: {
    isShow: {
      type: Boolean,
      default: false
    },
    isOrderMigrating: {
      type: Boolean,
      default: false
    }
  },
  data () {
    return {
      form: this.getDefaultForm()
    }
  },
  methods: {
    getDefaultForm () {
      return {
        fromCustomerEmail: '',
        toCustomerEmail: ''
      }
    },
    onClose () {
      this.$emit('onClose')
      this.resetForm()
    },
    resetForm () {
      this.form = this.getDefaultForm()
    },
    onClickMigrate () {
      this.$emit('migrateOrder', this.form)
    }
  }
}
</script>
