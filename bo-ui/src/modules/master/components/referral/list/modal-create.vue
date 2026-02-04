<template>
  <div>
    <Modal :is-show="showModalCreate" title="Create Referral" @onClose="onChangeModalCreate">
      <ValidationObserver v-slot="{ handleSubmit }">
        <div>
          <Field
            v-model="dataFormReferral.name"
            label="Name"
            type="name"
            name="name"
            rules="required"
          />
          <Field
            v-model="dataFormReferral.code"
            label="Referral Code"
            type="code"
            name="code"
            rules="required"
          />
          <Field
            v-model="dataFormReferral.accountName"
            label="Account Name"
            type="accountName"
            name="accountName"
            rules="required"
          />
          <Field
            v-model.number="dataFormReferral.media"
            input-type="SelectOptions"
            :data-list="mediaList"
            label="Media"
            name="media"
          />
          <Field
            v-model="dataFormReferral.linkProfile"
            label="Link Profile"
            type="linkProfile"
            name="linkProfile"
            rules="required"
          />
          <Toggle
            v-model="dataFormReferral.isEmployee"
            name="isEmployee"
            label="Employee Seakun"
            :true-value="1"
            :false-value="0"
            :checked="dataFormReferral.isEmployee === 1"
          />
          <div class="modal-footer justify-content-between">
            <Button
              :disabled="isLoadingCreateReferral"
              @click="onChangeModalCreate"
            >
              Close
            </Button>
            <Button
              type="button"
              variant="primary"
              :is-loading="isLoadingCreateReferral"
              @click="handleSubmit(onSubmitCreateReferral)"
            >
              Create Referral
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
import { required } from 'vee-validate/dist/rules'
import Button from 'components/button'
import { Modal, ModalConfirmation } from 'components/modal'
import Toggle from 'components/input/togle'
import { Field } from 'components/field'

extend('required', {
  ...required,
  message: 'This field is required'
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
    isLoadingCreateReferral: {
      type: Boolean,
      default: false
    }
  },
  data: () => ({
    mediaList: [
      {
        text: 'Twitter',
        value: 1
      },
      {
        text: 'Instagram',
        value: 2
      },
      {
        text: 'Tiktok',
        value: 3
      },
      {
        text: 'Youtube',
        value: 4
      },
      {
        text: 'Other',
        value: 5
      }
    ],
    dataFormReferral: {
      name: '',
      code: '',
      accountName: '',
      media: 1,
      linkProfile: '',
      isEmployee: 0
    }
  }),
  methods: {
    onChangeModalCreate () {
      this.$emit('onChangeModalCreate')
    },
    onSubmitCreateReferral () {
      const { dataFormReferral: { name, code, accountName, linkProfile, media, isEmployee } } = this
      this.$emit('onSubmitCreateReferral', { name, code, accountName, linkProfile, media: parseInt(media), isEmployee: isEmployee ? 1 : 0 })
    }
  }
}
</script>

<style>

</style>
