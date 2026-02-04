<template>
  <div>
    <Modal :is-show="showModalEdit" title="Edit Referral" @onClose="onChangeModalEdit">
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
          <Toggle
            v-model="dataFormReferral.isActive"
            name="isActive"
            label="Active"
            :true-value="1"
            :false-value="0"
            :checked="dataFormReferral.isActive === 1"
          />
          <div class="modal-footer justify-content-between">
            <Button
              :disabled="isLoadingEditReferral"
              @click="onChangeModalEdit"
            >
              Close
            </Button>
            <Button
              type="button"
              variant="primary"
              :is-loading="isLoadingEditReferral"
              @click="handleSubmit(onSubmitEditReferral)"
            >
              Save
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
  name: 'ModalEdit',
  components: {
    ValidationObserver,
    Field,
    Button,
    Modal,
    Toggle,
    ModalConfirmation
  },
  props: {
    showModalEdit: {
      type: Boolean,
      default: false
    },
    isLoadingEditReferral: {
      type: Boolean,
      default: false
    },
    dataReferral: {
      type: Object,
      default: () => {}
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
      uid: '',
      name: '',
      code: '',
      accountName: '',
      media: null,
      linkProfile: '',
      isEmployee: 0,
      isActive: 0
    }
  }),
  watch: {
    showModalEdit (val) {
      if (val) {
        this.getDataReferral(this.dataReferral)
      }
    }
  },
  methods: {
    onChangeModalEdit () {
      this.$emit('onChangeModalEdit')
    },
    onSubmitEditReferral () {
      const { dataFormReferral: { uid, name, code, accountName, linkProfile, media, isEmployee, isActive } } = this
      this.$emit('onSubmitEditReferral', { uid, name, code, accountName, linkProfile, media: parseInt(media), isEmployee: isEmployee ? 1 : 0, isActive: isActive ? 1 : 0 })
    },
    getDataReferral (data) {
      this.dataFormReferral = {
        uid: data.uid,
        name: data.name,
        code: data.code,
        accountName: data.accountName,
        media: data.media.refId,
        linkProfile: data.linkProfile,
        isEmployee: data.isEmployee,
        isActive: data.isActive
      }
    }
  }
}
</script>

  <style>

  </style>
