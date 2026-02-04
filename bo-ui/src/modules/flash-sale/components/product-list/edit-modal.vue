<template>
  <Modal :is-show="modalConfig.show" title="Edit Product" @onClose="onClose">
    <ValidationObserver v-slot="{ handleSubmit }">
      <Field
        v-model="form.quota"
        label="Quota"
        rules="required|minValue:1"
        name="quota"
        type="number"
      />
      <Field
        v-model="form.quotaSold"
        label="Quota Sold"
        name="quotaSold"
        disabled
      />
      <div class="d-flex justify-content-end block mt-4">
        <Button variant="secondary" version="new" size="sm" add-class="create-btn" @click="onClose">
          Cancel
        </Button>
        <Button version="new" size="sm" add-class="create-btn ml-4" @click="handleSubmit(onSubmit)">
          Save
        </Button>
      </div>
    </ValidationObserver>
  </Modal>
</template>

<script>
import { Modal } from 'components/modal'
import { ValidationObserver, extend } from 'vee-validate'
import { required } from 'vee-validate/dist/rules'
import Button from 'components/button'
import Field from 'components/field/field.vue'
import MasterService from '../../services'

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
    ValidationObserver,
    Button,
    Field
  },
  props: {
    modalConfig: {
      type: Object,
      default: () => {}
    }
  },
  data () {
    return {
      MasterService,
      form: {
        quota: 0,
        quotaSold: 0
      }

    }
  },
  watch: {
    modalConfig: {
      handler (val) {
        if (val) {
          const data = val?.data?.flashSaleVariant
          if (data) {
            this.form.quota = data.quotaLimit
            this.form.quotaSold = data.quotaSold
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
    async onSubmit () {
      try {
        this.$loadingBar.showLoading()

        const { quota } = this.form
        const { uid } = this.modalConfig.data.flashSaleVariant
        const params = {
          uid,
          payload: {
            quotaLimit: parseInt(quota)
          }
        }
        const editRes = await this.MasterService.editFlashSaleVariant(params)
        if (editRes.status === 200) {
          this.$notifier.showMessage({ content: 'Succesfully create new flash sale product', color: 'bg-success', title: 'Success' })
          this.$emit('refresh')
        }
      } catch (error) {
        console.error({ error })
      } finally {
        this.$loadingBar.hideLoading()
      }
    },
    onClose () {
      this.$emit('close')
    }
  }
}
</script>
