<template>
  <div>
    <Modal :is-show="showModalCreate" title="Create Customer" @onClose="onCloseHandler">
      <ValidationObserver v-slot="{ handleSubmit }">
        <div>
          <div v-if="dataCustomerDetail && isEdit">
            <Field
              v-model="dataCustomerUpdate.name"
              :value="dataCustomerUpdate.name"
              label="Name"
              type="text"
              name="name"
              rules="required|min:3"
            />
            <label>Email</label>
            <div v-for="(email, emailId) in dataCustomerUpdate.cusEmail" :key="emailId">
              <Row class="form-row form-inline">
                <Column class="form-input">
                  <Field
                    v-model="email.email"
                    :value="email.email"
                    type="text"
                    name="email"
                    rules="required|min:3"
                  />
                </Column>
                <Column class="form-input d-flex">
                  <Toggle
                    v-model="email.isActiveEmail"
                    name="active"
                    label="Active"
                    :true-value="1"
                    :false-value="0"
                    :checked="email.isActiveEmail === 1"
                  />
                </Column>
              </Row>
            </div>
            <label class="mt-3">Phone Number</label>
            <div v-for="(phone, phoneId) in dataCustomerUpdate.cusPhone" :key="phoneId">
              <Row class="form-row form-inline">
                <Column class="form-input">
                  <Field
                    v-model="phone.phoneNumber"
                    :value="phone.phoneNumber"
                    type="number"
                    name="phoneNumber"
                    rules="required|numeric"
                  />
                </Column>
                <Column class="form-input d-flex">
                  <Toggle
                    v-model="phone.isActivePhone"
                    name="active"
                    label="Active"
                    :true-value="1"
                    :false-value="0"
                    :checked="phone.isActivePhone === 1"
                  />
                </Column>
              </Row>
            </div>
          </div>
          <div v-else>
            <Field
              v-model="dataCustomerDetail.name"
              :value="dataCustomerDetail.name"
              label="Name"
              type="text"
              name="name"
              rules="required|min:3"
            />
            <Field
              v-model="dataCustomerDetail.email"
              :value="dataCustomerDetail.email"
              label="Email"
              type="text"
              name="email"
              rules="required|min:3"
            />
            <Field
              v-model="dataCustomerDetail.phoneNumber"
              :value="dataCustomerDetail.phoneNumber"
              label="Phone Number"
              type="number"
              name="phoneNumber"
              rules="required|numeric"
            />
          </div>
        </div>
        <div class="modal-footer justify-content-between">
          <Button
            :disabled="isLoadingCreateCustomer"
            @click="onCloseHandler"
          >
            Close
          </Button>
          <Button
            v-if="isEdit"
            type="button"
            variant="primary"
            :is-loading="isLoadingCreateCustomer"
            @click="handleSubmit(onSubmitUpdateCustomer)"
          >
            Save changes
          </Button>
          <Button
            v-else
            type="button"
            variant="primary"
            :is-loading="isLoadingCreateCustomer"
            @click="handleSubmit(onSubmitCreateCustomer)"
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
import {
  Row,
  Column
} from 'components/grid/'
import { ValidationObserver, extend } from 'vee-validate'
import { required, min, numeric } from 'vee-validate/dist/rules'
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

export default {
  name: 'ModalCreat',
  components: {
    ValidationObserver,
    Row,
    Column,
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
    isLoadingCreateCustomer: {
      type: Boolean,
      default: false
    },
    dataCustomer: {
      type: Object,
      default: () => {}
    },
    isEdit: {
      type: Boolean,
      default: false
    }
  },
  data: () => ({
    dataDefaultCustomerDetail: {
      uid: '',
      name: '',
      email: '',
      phoneNumber: 0
    },
    dataCustomerDetail: {
      uid: '',
      name: '',
      email: '',
      phoneNumber: 0
    },
    dataCustomerUpdate: {
      uid: '',
      name: '',
      cusEmail: [{
        email: '',
        isActiveEmail: false
      }],
      cusPhone: [{
        phoneNumber: '',
        isActivePhone: false
      }]
    }
  }),
  watch: {
    showModalCreate (value) {
      if (this.isEdit) {
        this.configValueForm()
      }
    }
  //   dataCustomerDetail () {
  //     this.onSubmitUpdateCustomer()
  //   }
  },
  mounted () {
    this.configValueForm()
  },
  methods: {
    onChangeModalCreate () {
      this.$emit('onChangeModalCreate')
    },
    async onCloseHandler () {
      const { isEdit, dataDefaultCustomerDetail, dataCustomerDetail, dataCustomerUpdate, dataCustomer } = this
      let isShowConfirmation = false
      if (isEdit) {
        const checkUpdateFieldIsChange = !ObjectHelper.isEquals(dataCustomerUpdate, dataCustomer)
        isShowConfirmation = checkUpdateFieldIsChange
      } else {
        const checkCreateFieldIsChange = !ObjectHelper.isEquals(dataDefaultCustomerDetail, dataCustomerDetail)
        isShowConfirmation = checkCreateFieldIsChange
      }

      if (isShowConfirmation) {
        const confirmation = await this.$refs.modalConfirmation.show({
          title: 'Konfirmasi Batal',
          message: 'Apakah kamu yakin membatalkan menambahkan Customer? Data akan tidak tersimpan jika dibatalkan',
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
    onSubmitCreateCustomer () {
      const { dataCustomerDetail: { name, email, phoneNumber, uid } } = this
      this.$emit('onSubmitCreateCustomer', { name, email, uid, phoneNumber: parseInt(phoneNumber) })
    },
    onSubmitUpdateCustomer () {
      const {
        dataCustomerUpdate: {
          uid,
          name,
          cusEmail: [{
            email,
            isActiveEmail
          }],
          cusPhone: [{
            phoneNumber,
            isActivePhone
          }]
        }
      } = this
      this.$emit('onSubmitUpdateCustomer', { name, email, uid, phoneNumber: parseInt(phoneNumber), isActiveEmail, isActivePhone })
    },
    configValueForm () {
      if (this.isEdit) {
        const { dataCustomer } = this
        const index = 0
        this.dataCustomerUpdate = {
          uid: dataCustomer.uid,
          name: dataCustomer.name,
          cusEmail: [{
            email: dataCustomer.customerEmail[index].email,
            isActiveEmail: dataCustomer.customerEmail[index].isActive
          }],
          cusPhone: [{
            phoneNumber: dataCustomer.customerPhone[index].phoneNumber,
            isActivePhone: dataCustomer.customerPhone[index].isActive
          }]
        }
      }
    }
  }
}
</script>

<style>

</style>
