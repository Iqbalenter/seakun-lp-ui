<template>
  <div>
    <Modal :is-show="showModalCreate" title="Create Email" @onClose="onCloseHandler">
      <ValidationObserver v-slot="{ handleSubmit }">
        <div>
          <Field
            v-model="dataEmailDetail.email"
            :value="dataEmailDetail.email"
            label="Email"
            type="email"
            name="email"
            rules="required|min:3"
            :disabled="isEdit"
          />
          <Field
            v-model="dataEmailDetail.password"
            :value="dataEmailDetail.password"
            label="Password"
            type="text"
            name="password"
            rules="required|min:5"
          />
          <Field
            v-model="dataEmailDetail.recoveryEmail"
            :value="dataEmailDetail.recoveryEmail"
            label="Recovery Email"
            type="email"
            name="recoveryEmail"
          />
          <Field
            v-model="dataEmailDetail.recoveryPhone"
            :value="dataEmailDetail.recoveryPhone"
            label="Recovery Phone"
            type="text"
            name="recoveryPhone"
          />
          <Field
            v-model="dataEmailDetail.recoveryPhoneHolder"
            :value="dataEmailDetail.recoveryPhoneHolder"
            label="Recovery Phone Holder"
            type="text"
            name="recoveryPhoneHolder"
          />
          <Toggle
            v-model="dataEmailDetail.status"
            name="active"
            label="Active"
            :true-value="1"
            :false-value="2"
            :checked="dataEmailDetail.status === 1"
          />
          <div v-if="isEdit">
            <label class="mt-2">Providers Usage:</label> <br>
            <ul v-if="dataEmailDetail.providers[0] !== null">
              <li v-for="(provider, index) in dataEmailDetail.providers" :key="index">
                <p> {{ provider }} </p>
              </li>
            </ul>
            <ul v-else>
              <li>-</li>
            </ul>
          </div>
          <div class="modal-footer justify-content-between mt-3">
            <Button
              :disabled="isLoadingCreateEmail"
              @click="onCloseHandler"
            >
              Close
            </Button>
            <Button
              v-if="isEdit"
              type="button"
              variant="primary"
              :is-loading="isLoadingCreateEmail"
              @click="handleSubmit(onSubmitUpdateEmail)"
            >
              Save changes
            </Button>
            <Button
              v-else
              type="button"
              variant="primary"
              :is-loading="isLoadingCreateEmail"
              @click="handleSubmit(onSubmitCreateEmail)"
            >
              Create Email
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
import { required, min, confirmed } from 'vee-validate/dist/rules'
import Button from 'components/button'
import Toggle from 'components/input/togle'
import Modal, { ModalConfirmation } from 'components/modal'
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
extend('confirmed', {
  ...confirmed,
  message: 'This password must be the same with the above password'
})

export default {
  name: 'ModalCreate',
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
    isLoadingCreateEmail: {
      type: Boolean,
      default: false
    },
    dataEmail: {
      type: Object,
      default: () => {}
    },
    providerList: {
      type: Array,
      default: () => []
    },
    isEdit: {
      type: Boolean,
      default: false
    }
  },
  data: () => ({
    dataEmailDetail: {
      email: '',
      password: '',
      recoveryEmail: '',
      providers: [],
      uid: '',
      status: 1,
      recoveryPhone: '',
      recoveryPhoneHolder: ''
    },
    dataDefaultModalCreate: {
      email: '',
      password: '',
      recoveryEmail: '',
      providers: [],
      uid: '',
      status: 1,
      recoveryPhone: '',
      recoveryPhoneHolder: ''
    },
    emailStatus: {
      refId: 1
    }
  }),
  watch: {
    showModalCreate (value) {
      if (this.isEdit) {
        this.configValueForm()
      } else {
        this.dataEmailDetail = { ...this.dataDefaultModalCreate }
      }
    }
  },
  methods: {
    onChangeModalCreate () {
      this.$emit('onChangeModalCreate')
    },
    async onCloseHandler () {
      const { isEdit, dataDefaultModalCreate, dataEmailDetail, dataEmail } = this
      let isShowConfirmation = false
      if (isEdit) {
        isShowConfirmation = false
      } else {
        const checkCreateFieldIsChange = !ObjectHelper.isEquals({ email: dataDefaultModalCreate.email, password: dataDefaultModalCreate.password }, { email: dataEmailDetail.email, password: dataEmailDetail.password })
        isShowConfirmation = checkCreateFieldIsChange
      }

      if (isShowConfirmation) {
        const confirmation = await this.$refs.modalConfirmation.show({
          title: 'Konfirmasi Batal',
          message: 'Apakah kamu yakin membatalkan menambahkan Email? Data akan tidak tersimpan jika dibatalkan',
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
    onSubmitCreateEmail () {
      const {
        dataEmailDetail: {
          uid,
          email,
          password,
          recoveryEmail,
          status,
          recoveryPhone,
          recoveryPhoneHolder
        }
      } = this
      this.$emit('onSubmitCreateEmail', {
        uid,
        email,
        password,
        status,
        recoveryEmail,
        recoveryPhone,
        recoveryPhoneHolder
      })
    },
    onSubmitUpdateEmail () {
      const {
        dataEmailDetail: {
          uid,
          email,
          password,
          status,
          recoveryEmail,
          recoveryPhone,
          recoveryPhoneHolder
        }
      } = this
      this.$emit('onSubmitUpdateEmail', {
        uid,
        email,
        password,
        status,
        recoveryEmail,
        recoveryPhone,
        recoveryPhoneHolder
      })
    },
    configValueForm () {
      if (this.isEdit) {
        const { dataEmail } = this
        this.dataEmailDetail = {
          email: dataEmail.email,
          password: dataEmail.password,
          recoveryEmail: dataEmail.recoveryEmail,
          recoveryPhone: dataEmail.recoveryPhone,
          recoveryPhoneHolder: dataEmail.recoveryPhoneHolder,
          uid: dataEmail.uid,
          status: dataEmail.status.refId
        }
        const newProviders = []
        for (const provider of this.dataEmail.usage) {
          newProviders.push(provider.providerName)
        }
        this.dataEmailDetail.providers = newProviders
      }
    }
  }
}
</script>

<style>
.checkbox-lg {
  transform : scale(1.5);
}
</style>
