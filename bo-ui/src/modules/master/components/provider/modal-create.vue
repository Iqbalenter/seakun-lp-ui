<template>
  <div>
    <Modal :is-show="showModalCreate" title="Create Provider" @onClose="onCloseHandler">
      <ValidationObserver v-slot="{ handleSubmit }">
        <div>
          <Field
            v-model="dataProviderDetail.name"
            :value="dataProviderDetail.name"
            label="Name"
            type="text"
            name="name"
            rules="required|min:3"
          />
          <Field
            v-model="dataProviderDetail.suffix"
            :value="dataProviderDetail.suffix"
            label="Suffix"
            type="suffix"
            name="password"
            rules="required|min:3"
            :disabled="isEdit"
          />
          <Field
            v-model="dataProviderDetail.providerCode"
            :value="dataProviderDetail.providerCode"
            label="Provider Code"
            type="providerCode"
            name="providerCode"
            :rules="{ required: true, min: 2, regex: /^[A-Z]+$/ }"
            :disabled="isEdit"
          />
          <Field
            v-model="dataProviderDetail.memberLimit"
            :value="dataProviderDetail.memberLimit"
            label="Member Limit"
            type="number"
            name="memberLimit"
            rules="required|numeric"
          />
          <Field
            v-model="dataProviderDetail.price"
            :value="dataProviderDetail.price"
            label="Price"
            type="number"
            name="price"
            rules="required"
          />
          <Toggle
            v-model="dataProviderDetail.isActive"
            name="active"
            label="Active"
            :true-value="1"
            :false-value="0"
            :checked="dataProviderDetail.isActive === 1"
          />
        </div>
        <div class="modal-footer justify-content-between">
          <Button
            :disabled="isLoadingCreateProvider"
            @click="onCloseHandler"
          >
            Close
          </Button>
          <Button
            v-if="isEdit"
            type="button"
            variant="primary"
            :is-loading="isLoadingCreateProvider"
            @click="handleSubmit(onSubmitUpdateProvider)"
          >
            Save changes
          </Button>
          <Button
            v-else
            type="button"
            variant="primary"
            :is-loading="isLoadingCreateProvider"
            @click="handleSubmit(onSubmitCreateProvider)"
          >
            Save
          </Button>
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
import { required, min, numeric, regex } from 'vee-validate/dist/rules'
import Button from 'components/button'
import { Modal, ModalConfirmation } from 'components/modal'
import Toggle from 'components/input/togle'
import { Field } from 'components/field'
import ObjectHelper from 'helper/utils/object'

extend('min', {
  ...min,
  params: ['length'],
  message: 'The {_field_} field must have at least {length} characters'
})
extend('required', {
  ...required,
  message: 'This field is required'
})
extend('numeric', {
  ...numeric,
  message: 'This field must consist of positive numbers only'
})
extend('regex', {
  ...regex,
  message: 'This field must consist of uppercase letters'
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
    isLoadingCreateProvider: {
      type: Boolean,
      default: false
    },
    dataProvider: {
      type: Object,
      default: () => {}
    },
    isEdit: {
      type: Boolean,
      default: false
    }
  },
  data: () => ({
    dataProviderDetail: {
      name: '',
      suffix: '',
      providerCode: '',
      memberLimit: 0,
      price: 0,
      isActive: 0
    },
    dataDefaultModalCreate: {
      name: '',
      suffix: '',
      providerCode: '',
      memberLimit: 0,
      price: 0,
      isActive: 0
    }
  }),
  watch: {
    showModalCreate (value) {
      if (this.isEdit) {
        this.configValueForm()
      } else {
        this.dataProviderDetail = { ...this.dataDefaultModalCreate }
      }
    }
  //   dataProviderDetail () {
  //     this.onSubmitUpdateProvider()
  //   }
  },
  methods: {
    onChangeModalCreate () {
      this.$emit('onChangeModalCreate')
      // console.log(this.isEdit)
    },
    async onCloseHandler () {
      const { isEdit, dataProviderDetail, dataDefaultModalCreate, dataProvider } = this
      let isShowConfirmation = false
      if (isEdit) {
        const checkUpdateFieldIsChange = !ObjectHelper.isEquals(dataProviderDetail, dataProvider)
        isShowConfirmation = checkUpdateFieldIsChange
      } else {
        const checkCreateFieldIsChange = !ObjectHelper.isEquals(dataProviderDetail, dataDefaultModalCreate)
        isShowConfirmation = checkCreateFieldIsChange
      }

      if (isShowConfirmation) {
        const confirmation = await this.$refs.modalConfirmation.show({
          title: 'Konfirmasi Batal',
          message: 'Apakah kamu yakin membatalkan menambahkan Provider? Data akan tidak tersimpan jika dibatalkan',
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
    onSubmitCreateProvider () {
      const { dataProviderDetail: { name, suffix, isActive, memberLimit, price, uid, providerCode } } = this
      this.$emit('onSubmitCreateProvider', { name, suffix, uid, providerCode, memberLimit: parseInt(memberLimit), price: parseInt(price), isActive: isActive ? 1 : 0 })
    },
    onSubmitUpdateProvider () {
      const { dataProviderDetail: { name, suffix, isActive, memberLimit, price, uid, providerCode } } = this
      this.$emit('onSubmitUpdateProvider', { name, suffix, uid, providerCode, memberLimit: parseInt(memberLimit), price: parseInt(price), isActive: isActive ? 1 : 0 })
    },
    configValueForm () {
      if (this.isEdit) {
        const { dataProvider } = this
        this.dataProviderDetail = {
          name: dataProvider.name,
          suffix: dataProvider.suffix,
          providerCode: dataProvider.providerCode,
          memberLimit: dataProvider.memberLimit,
          price: dataProvider.price,
          uid: dataProvider.uid,
          isActive: dataProvider.isActive
        }
      }
    }
  }
}
</script>

<style>

</style>
