<template>
  <div>
    <Modal :is-show="showModalCreate" :title="isEdit ? 'Edit Payment':'Create Payment'" @onClose="onCloseHandler">
      <ValidationObserver v-slot="{ handleSubmit }">
        <div>
          <Field
            v-model="dataPaymentDetail.bankAccountName"
            :value="dataPaymentDetail.bankAccountName"
            label="Account Name"
            name="bankAccountName"
            rules="required"
          />
          <Field
            v-model="dataPaymentDetail.bankAccountNumber"
            :value="dataPaymentDetail.bankAccountNumber"
            label="Account Number"
            name="bankAccountNumber"
            rules="required"
          />
          <form class="mb-3">
            <label for="">Payment Bank</label>
            <select
              v-model="dataPaymentDetail.bank"
              size="1"
              class="form-control"
            >
              <option
                v-for="(ref, id) in bankReferential"
                :key="id"
                :value="ref.refId"
              >
                {{ ref.value }}
              </option>
            </select>
          </form>
          <form class="mb-3">
            <label for="">Card Type</label>
            <select
              v-model="dataPaymentDetail.cardType"
              size="1"
              class="form-control"
            >
              <option
                v-for="(ref, id) in cardType"
                :key="id"
                :value="ref.refId"
              >
                {{ ref.value }}
              </option>
            </select>
          </form>

          <form class="mb-3">
            <label for="">Payment Type</label>
            <select
              v-model="dataPaymentDetail.paymentType"
              size="1"
              class="form-control"
            >
              <option
                v-for="(ref, id) in paymentType"
                :key="id"
                :value="ref.refId"
              >
                {{ ref.value }}
              </option>
            </select>
          </form>
          <section class="ml-1">
            <!-- <input id="paymentMethod" v-model="dataPaymentDetail.paymentMethod" type="checkbox" name="paymentMethod" style="transform : scale(1.5);">
            <label for="paymentMethod" class="pointer ml-2">Payment Method</label> -->
          </section>
          <div v-if="!isEdit">
            <Toggle
              v-model="dataPaymentDetail.isBulking"
              name="isBulking"
              label="Create Multiple"
              :true-value="1"
              :false-value="0"
              :checked="dataPaymentDetail.isBulking == 1"
            />
            <div v-if="dataPaymentDetail.isBulking == 1">
              <Field
                v-model="dataPaymentDetail.lowerLimit"
                :value="dataPaymentDetail.lowerLimit"
                label="Start"
                type="number"
                name="lowerLimit"
              />
              <Field
                v-model="dataPaymentDetail.upperLimit"
                :value="dataPaymentDetail.upperLimit"
                label="End"
                type="number"
                name="upperLimit"
              />
            </div>
          </div>

          <div class="modal-footer justify-content-between">
            <Button
              :disabled="isLoadingCreatePayment"
              @click="onCloseHandler"
            >
              Close
            </Button>
            <Button
              v-if="isEdit"
              type="button"
              variant="primary"
              :is-loading="isLoadingCreatePayment"
              @click="handleSubmit(onSubmitUpdatePayment)"
            >
              Save changes
            </Button>
            <Button
              v-else
              type="button"
              variant="primary"
              :is-loading="isLoadingCreatePayment"
              @click="handleSubmit(onSubmitCreatePayment)"
            >
              Create Payment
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
import { Field } from 'components/field'
import ObjectHelper from 'helper/utils/object'
import Toggle from 'components/input/togle'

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
    ModalConfirmation,
    Toggle
  },
  props: {
    showModalCreate: {
      type: Boolean,
      default: false
    },
    isLoadingCreatePayment: {
      type: Boolean,
      default: false
    },
    isLoadingGetListReferential: {
      type: Boolean,
      default: false
    },
    dataPayment: {
      type: Object,
      default: () => {}
    },
    dataDetailReferential: {
      type: Object,
      default: () => {}
    },
    isEdit: {
      type: Boolean,
      default: false
    }
  },
  data: () => ({
    dataPaymentDetail: {
      bank: 0,
      bankAccountNumber: '',
      bankAccountName: '',
      paymentMethod: false,
      paymentType: 1,
      cardType: 0,
      isBulking: 0,
      upperLimit: 1,
      lowerLimit: 1
    },
    dataDefaultModalCreate: {
      bank: 0,
      bankAccountNumber: '',
      bankAccountName: '',
      paymentMethod: false,
      paymentType: 1,
      cardType: 0,
      isBulking: 0,
      upperLimit: 1,
      lowerLimit: 1
    }
  }),
  computed: {
    bankReferential () {
      const { list } = this.dataDetailReferential
      const bankList = list.filter(item => item.tableName === 'seakun_payment' && item.fieldName === 'bank')
      return bankList
    },
    paymentType () {
      const { list } = this.dataDetailReferential
      const paymentTypeList = list.filter(item => item.fieldName === 'payment_type')
      return paymentTypeList
    },
    cardType () {
      const { list } = this.dataDetailReferential
      const cardTypeList = list.filter(item => item.fieldName === 'card_type')
      return cardTypeList
    }
  },
  watch: {
    showModalCreate () {
      if (this.isEdit) {
        this.configValueForm()
      } else {
        this.dataPaymentDetail = { ...this.dataDefaultModalCreate }
      }
    }
  },
  methods: {
    onChangeModalCreate () {
      this.$emit('onChangeModalCreate')
    },
    async onCloseHandler () {
      const { isEdit, dataDefaultModalCreate, dataPaymentDetail, dataPayment } = this
      let isShowConfirmation = false
      if (isEdit) {
        // Todo check from api and pass equals
        // const checkUpdateFieldIsChange = !ObjectHelper.isEquals(dataPaymentDetail, dataPayment)
        isShowConfirmation = false
      } else {
        const checkCreateFieldIsChange = !ObjectHelper.isEquals(dataDefaultModalCreate, dataPaymentDetail)
        isShowConfirmation = checkCreateFieldIsChange
      }

      if (isShowConfirmation) {
        const confirmation = await this.$refs.modalConfirmation.show({
          title: 'Konfirmasi Batal',
          message: 'Apakah kamu yakin membatalkan menambahkan Payment? Data akan tidak tersimpan jika dibatalkan',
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
    onSubmitCreatePayment () {
      const { dataPaymentDetail } = this
      const { bank, paymentMethod, isBulking } = dataPaymentDetail

      const upperLimit = parseInt(this.dataPaymentDetail.upperLimit)
      const lowerLimit = parseInt(this.dataPaymentDetail.lowerLimit)
      if (lowerLimit >= upperLimit && isBulking === 1) {
        this.$notifier.showMessage({ content: 'End must be greater than start.', color: 'bg-danger', title: 'Failed' })
        return
      }
      this.$emit('onSubmitCreatePayment', { ...dataPaymentDetail, bank: parseInt(bank), upperLimit, lowerLimit, paymentMethod: paymentMethod ? 1 : 0 })
    },
    onSubmitUpdatePayment () {
      const { dataPaymentDetail: { uid, bank, paymentMethod } } = this
      this.$emit('onSubmitUpdatePayment', { ...this.dataPaymentDetail, uid, bank, paymentMethod: paymentMethod ? 1 : 0 })
    },
    configValueForm () {
      if (this.isEdit) {
        const { uid, bank, cardType, paymentType, paymentMethod, bankAccountName, bankAccountNumber } = this.dataPayment
        const handleCardType = cardType.refId === null ? 0 : cardType.refId
        this.dataPaymentDetail = {
          uid, bank: bank.refId, cardType: handleCardType, paymentType: paymentType.refId, paymentMethod: paymentMethod === 1, bankAccountName, bankAccountNumber
        }
      }
    }
  }
}
</script>

<style>

</style>
