<template>
  <div>
    <Modal :is-show="showModalCreate" title="Create Voucher" @onClose="onCloseHandler">
      <ValidationObserver v-slot="{ handleSubmit }">
        <div>
          <Field
            v-model="dataVoucherDetail.code"
            :value="dataVoucherDetail.code"
            label="Code"
            type="code"
            name="code"
            rules="required"
            :disabled="isEdit"
          />
          <Field
            v-model="dataVoucherDetail.voucherType"
            :value="dataVoucherDetail.voucherType"
            label="Voucher Type"
            type="voucherType"
            name="voucherType"
            rules="required"
          />
          <Field
            v-model="dataVoucherDetail.discount"
            :value="dataVoucherDetail.discount"
            label="Discount"
            type="discount"
            name="discount"
            rules="required"
          />
          <Toggle
            v-model="dataVoucherDetail.isActive"
            name="active"
            label="Active"
            :true-value="1"
            :false-value="0"
            :checked="dataVoucherDetail.isActive === 1"
          />
          <div class="modal-footer justify-content-between">
            <Button
              :disabled="isLoadingCreateVoucher"
              @click="onCloseHandler"
            >
              Close
            </Button>
            <Button
              v-if="isEdit"
              type="button"
              variant="primary"
              :is-loading="isLoadingCreateVoucher"
              @click="handleSubmit(onSubmitUpdateVoucher)"
            >
              Save changes
            </Button>
            <Button
              v-else
              type="button"
              variant="primary"
              :is-loading="isLoadingCreateVoucher"
              @click="handleSubmit(onSubmitCreateVoucher)"
            >
              Create Voucher
            </Button>
          </div>
        </div>
      </ValidationObserver>
    </Modal>
    <ModalConfirmation
      ref="modalConfirmation"
    />
  </div>
</template>

<script>
import { ValidationObserver, extend } from 'vee-validate'
import { required, min } from 'vee-validate/dist/rules'
import Button from 'components/button'
import { Modal, ModalConfirmation } from 'components/modal'
import Toggle from 'components/input/togle'
import ObjectHelper from 'helper/utils/object'

// import { Togle } from 'components/input'
import { Field } from 'components/field'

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
  name: 'ModalCreat',
  components: {
    ValidationObserver,
    Field,
    Button,
    Modal,
    Toggle,
    ModalConfirmation
  },
  props: {
    showModalCreate: {
      type: Boolean,
      default: false
    },
    isLoadingCreateVoucher: {
      type: Boolean,
      default: false
    },
    dataVoucher: {
      type: Object,
      default: () => {}
    },
    isEdit: {
      type: Boolean,
      default: false
    }
  },
  data: () => ({
    dataVoucherDetail: {
      uid: '',
      code: '',
      voucherType: '',
      discount: 0,
      isActive: 0
    },
    dataDefaultModalCreate: {
      uid: '',
      code: '',
      voucherType: '',
      discount: 0,
      isActive: 0
    }
  }),
  watch: {
    showModalCreate () {
      if (this.isEdit) {
        this.configValueForm()
      } else {
        this.dataVoucherDetail = { ...this.dataDefaultModalCreate }
      }
    }
  },
  methods: {
    onChangeModalCreate () {
      this.$emit('onChangeModalCreate')
    },
    async onCloseHandler () {
      const { isEdit, dataDefaultModalCreate, dataVoucherDetail } = this
      let isShowConfirmation = false
      if (isEdit) {
        // Todo check from api and pass equals
        // const checkUpdateFieldIsChange = !ObjectHelper.isEquals(dataPaymentDetail, dataPayment)
        isShowConfirmation = false
      } else {
        const checkCreateFieldIsChange = !ObjectHelper.isEquals(dataDefaultModalCreate, dataVoucherDetail)
        isShowConfirmation = checkCreateFieldIsChange
      }

      if (isShowConfirmation) {
        const confirmation = await this.$refs.modalConfirmation.show({
          title: 'Konfirmasi Batal',
          message: 'Apakah kamu yakin membatalkan menambahkan Voucher? Data akan tidak tersimpan jika dibatalkan',
          okButton: 'Iya Yakin',
          cancelButton: 'Tidak'
        })
        if (confirmation) {
          this.$emit('onChangeModalCreate')
        }
      } else {
        this.$emit('onChangeModalCreate')
      }
    },
    onSubmitCreateVoucher () {
      const { dataVoucherDetail: { code, voucherType, discount, isActive } } = this
      this.$emit('onSubmitCreateVoucher', { code, voucherType, discount: parseInt(discount), isActive: isActive ? 1 : 0 })
    },
    onSubmitUpdateVoucher () {
      const { dataVoucherDetail: { uid, code, voucherType, discount, isActive } } = this
      this.$emit('onSubmitUpdateVoucher', { uid, code, voucherType, discount: parseInt(discount), isActive: isActive ? 1 : 0 })
    },
    configValueForm () {
      if (this.isEdit) {
        const { dataVoucher } = this
        this.dataVoucherDetail = {
          uid: dataVoucher.uid,
          code: dataVoucher.code,
          voucherType: dataVoucher.voucherType,
          discount: dataVoucher.discount,
          isActive: dataVoucher.isActive
        }
      }
    }
  }
}
</script>

<style>

</style>
