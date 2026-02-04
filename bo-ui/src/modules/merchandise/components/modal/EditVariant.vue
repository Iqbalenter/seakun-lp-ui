<template>
  <Modal :is-show="isShow" title="Add Product" @onClose="closeModal">
    <ValidationObserver v-slot="{ handleSubmit }">
      <Field
        v-model="payload.name"
        :value="payload.name"
        label="Name"
        type="text"
        name="name"
        rules="required"
      />
      <Field
        v-model="payload.code"
        :value="payload.code"
        label="Code"
        type="text"
        name="code"
        rules="required"
      />
      <Field
        v-model="payload.price"
        :value="payload.price"
        label="Price"
        type="number"
        name="price"
        rules="minValue:4"
      />
      <section>
        <p class="mb-1">
          Status:
        </p>
        <Toggle
          v-model="payload.isActive"
          class="mb-4"
          name="active"
          label="Active"
          :true-value="1"
          :false-value="0"
          :checked="payload.isActive === 1"
        />
      </section>

      <div
        class="w-100 d-flex justify-content-between "
        style="margin-top: 32px;"
      >
        <Button
          @click="closeModal"
        >
          Cancel
        </Button>
        <Button
          type="button"
          variant="primary"
          :is-loading="isLoading"
          @click="handleSubmit(editVariant)"
        >
          Save
        </Button>
      </div>
    </ValidationObserver>
  </Modal>
</template>

<script>
import Modal from 'components/modal'
import { Field } from 'components/field'
import Button from 'components/button'
import Toggle from 'components/input/togle'
import { ValidationObserver, extend } from 'vee-validate'
import { required } from 'vee-validate/dist/rules'
import MasterService from '../../services/master'

extend('required', {
  ...required,
  message: 'This field is required'
})
extend('minValue', {
  validate (value) {
    return value >= 1
  },
  message: 'This field is required'
})

export default {
  components: {
    Modal,
    Field,
    Button,
    ValidationObserver,
    Toggle
  },
  props: {
    isShow: {
      type: Boolean,
      default: false
    },
    variantData: {
      type: Object,
      default: () => {}
    }
  },
  data () {
    return {
      MasterService,
      payload: {
        name: '',
        code: '',
        price: 0,
        isActive: 0,
        sequence: 1
      },
      variantUid: '',
      isLoading: false

    }
  },
  watch: {
    variantData: {
      handler (newVal) {
        if (newVal) {
          this.variantUid = newVal.uid
          this.payload = {
            ...this.payload,
            name: newVal.name,
            code: newVal.code,
            price: newVal.price,
            isActive: newVal.isActive
          }
        }
      },
      immediate: true
    }
  },
  mounted () {
    this.MasterService = new MasterService(this)
  },
  methods: {
    closeModal () {
      this.$emit('onClose')
    },
    async editVariant () {
      try {
        this.isLoading = true
        const { MasterService, payload, variantUid } = this
        payload.price = parseInt(payload.price)
        const editRes = await MasterService.editProductVariant(variantUid, payload)
        if (editRes.status === 200) {
          this.$notifier.showMessage({
            content: 'Variant updated successfully',
            color: 'bg-success',
            title: 'Success'
          })
          this.$emit('refreshVariant', payload)
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })

        console.error({ error })
      } finally {
        this.isLoading = false
      }
    }
  }

}
</script>
