<template>
  <Modal :is-show="showModalEditContact" title="Edit Account Credentials" @onClose="onClose">
    <ValidationObserver v-slot="{ handleSubmit }">
      <Field
        v-model="profileName"
        :value="profileName"
        label="Profile Name"
        name="name"
      />
      <Field
        v-model="profileEmail"
        :value="profileEmail"
        label="Email"
        name="email"
      />
      <Field
        v-model="profilePhone"
        :value="profilePhone"
        label="Phone Number"
        name="phoneNumber"
      />
      <Field
        v-model="profilePassword"
        :value="profilePassword"
        label="Pin/Profile Password"
        name="profilePassword"
      />
      <template v-if="providerSlug === 'capcut'">
        <p>
          Device Type
        </p>
        <Radio v-model="profileDevice" label="None" :value="null" />
        <Radio v-model="profileDevice" label="Desktop" value="desktop" class="mt-2" />
        <Radio v-model="profileDevice" label="Mobile" value="mobile" class="mt-2 mb-3" />
      </template>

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
          @click="handleSubmit(onSubmitEditContact)"
        >
          Save changes
        </button>
      </div>
    </ValidationObserver>
  </Modal>
</template>

<script>
import { ValidationObserver, extend } from 'vee-validate'
import { required } from 'vee-validate/dist/rules'
import Button from 'components/button'
import { Modal } from 'components/modal'
import { Field } from 'components/field'
import { mapActions, mapGetters } from 'vuex'
import Radio from 'components/input/radio.vue'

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
    Radio
  },
  data: () => ({
    profileEmail: null,
    profileName: null,
    profilePhone: null,
    profilePassword: null,
    profileDevice: null,
    providerSlug: null
  }),
  computed: {
    ...mapGetters({
      dataEditContact: 'order/getEditContact'
    }),
    dataOrder () {
      return this.dataEditContact.data
    },
    isLoading () {
      return this.dataEditContact.loading
    },
    showModalEditContact () {
      return this.dataEditContact.showModal
    }
  },
  watch: {
    showModalEditContact () {
      this.getDataContact(this.dataOrder)
    }
  },
  methods: {
    ...mapActions({
      fetchEditProfile: 'order/editProfile',
      setShowModalEditContact: 'order/setShowModalEditContact'
    }),
    onClose () {
      this.setShowModalEditContact(false)
    },
    onSubmitEditContact () {
      const { profileEmail, profileName, profilePhone, profilePassword, profileDevice } = this

      const params = {
        uid: this.dataOrder.uid,
        payload: {
          profileEmail, profilePhone, profileName, profilePassword, profileDevice
        }
      }

      this.fetchEditProfile(params)
    },
    getDataContact (data) {
      const { profileEmail, profilePhone, profileName, profilePassword, profileDevice, packageVariant } = data
      const providerSlug = packageVariant?.providerSlug || ''
      this.profileEmail = profileEmail
      this.profilePhone = profilePhone
      this.profileName = profileName
      this.profilePassword = profilePassword
      this.profileDevice = profileDevice
      this.providerSlug = providerSlug
    }
  }
}
</script>

  <style>

  </style>
