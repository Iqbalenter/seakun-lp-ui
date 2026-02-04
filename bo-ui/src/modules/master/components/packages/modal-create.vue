<template>
  <Modal :is-show="showModalCreate" title="Create Package" @onClose="onChangeModalCreate">
    <ValidationObserver v-slot="{ handleSubmit }">
      <div>
        <Field
          v-model="dataPackageDetail.providerUid"
          :data-list="providerList"
          :value="dataPackageDetail.providerUid"
          label="Provider"
          input-type="SelectSearch"
          name="provider"
          rules="required"
          @onClickOption="onClickOptionsProvider"
        />

        <Field
          v-model="dataPackageDetail.name"
          :value="dataPackageDetail.name"
          label="Name"
          type="name"
          name="name"
          rules="required"
        />
        <Row>
          <Column>
            <Field
              v-model="dataPackageDetail.adminFee"
              :value="dataPackageDetail.adminFee"
              label="Admin Fee"
              type="adminFee"
              name="adminFee"
              rules="required"
            />
          </Column>
          <Column>
            <Field
              v-model="dataPackageDetail.price"
              :value="dataPackageDetail.price"
              label="Price"
              type="price"
              name="price"
              rules="required"
            />
          </Column>
        </Row>
        <Field
          v-model="dataPackageDetail.notes"
          :value="dataPackageDetail.notes"
          label="Notes"
          type="notes"
          name="notes"
          rules="required"
        />
        <div v-if="dataPackageDetail && dataPackageDetail.benefit">
          <label>Benefits:</label>
          <Button
            variant="primary"
            size="sm"
            class="ml-2 float-sm-right"
            @click="onClickAddBenefit"
          >
            Add Benefit
          </Button>
          <div
            v-for="(benefit,benId) in dataPackageDetail.benefit"
            :key="benId"
            class="mt-1"
          >
            <div class="form-inline">
              <ValidationProvider v-slot="{ errors }" novalidate class="" rules="required">
                <Input
                  v-model="dataPackageDetail.benefit[benId]"
                  placeholder="Add Benefits"
                  name="benefits"
                  size="md"
                  :error="errors[0]"
                  class="mt-1"
                />
                <!-- <input
                v-model="dataPackageDetail.benefit[benId]"
                placeholder="Add Benefits (required)"
                name="benefits"
                size="md"
                class="form-control ml-3 mt-1"
                :class="{'is-invalid' : errors}"
                required
              >
              <div id="error" class="error ml-3 mt-2 invalid-feedback">
                {{ errors[0] }}
              </div> -->
              </ValidationProvider>
              <Button
                v-if="benId > 0"
                variant="danger"
                size="md"
                class="ml-2 mt-1 py-1"
                @click="onClickRemoveBenefit(benId)"
              >
                <IconDelete color="white" />
              </Button>
            </div>
          </div>
        </div>

        <Row class="mt-3">
          <Column class="col-3">
            <Toggle
              v-model="dataPackageDetail.isHost"
              name="host"
              label="Host"
              :true-value="1"
              :false-value="0"
              :checked="dataPackageDetail.isHost === 1"
            />
          </Column>
          <Column class="col-4">
            <Toggle
              v-model="dataPackageDetail.isActive"
              name="active"
              label="Active"
              :true-value="1"
              :false-value="0"
              :checked="dataPackageDetail.isActive === 1"
            />
          </Column>
        </Row>
      </div>
      <div class="modal-footer justify-content-between">
        <Button
          :disabled="isLoadingCreatePackage"
          @click="onChangeModalCreate"
        >
          Close
        </Button>
        <Button
          v-if="isEdit"
          type="button"
          variant="primary"
          :is-loading="isLoadingCreatePackage"
          @click="handleSubmit(onSubmitUpdatePackage)"
        >
          Save changes
        </Button>
        <Button
          v-else
          type="button"
          variant="primary"
          :is-loading="isLoadingCreatePackage"
          @click="handleSubmit(onSubmitCreatePackage)"
        >
          Save
        </Button>
      </div>
    </ValidationObserver>
  </Modal>
</template>

<script>
import {
  Row,
  Column
} from 'components/grid/'
import { ValidationObserver, ValidationProvider, extend } from 'vee-validate'
import { required, min } from 'vee-validate/dist/rules'
import Button from 'components/button'
import Toggle from 'components/input/togle'
import { Modal } from 'components/modal'
// import { Togle } from 'components/input'
import { Field } from 'components/field'
import { Input } from 'components/input'
import IconDelete from 'shared/components/icon/delete.vue'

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
    Row,
    Column,
    ValidationObserver,
    ValidationProvider,
    Field,
    Button,
    Modal,
    Toggle,
    Input,
    IconDelete
  },
  props: {
    showModalCreate: {
      type: Boolean,
      default: false
    },
    isLoadingCreatePackage: {
      type: Boolean,
      default: false
    },
    dataPackage: {
      type: Object,
      default: () => {}
    },
    isEdit: {
      type: Boolean,
      default: false
    },
    providerList: {
      type: Array,
      default: () => ([])
    }
  },
  data: () => ({
    dataPackageDetail: {
      uid: '',
      providerUid: '',
      name: '',
      adminFee: 0,
      price: 0,
      memberLimit: 0,
      notes: '',
      isHost: 0,
      isActive: 0,
      benefit: []
    },
    dataDefaultModalCreate: {
      uid: '',
      providerUid: '',
      name: '',
      adminFee: 0,
      price: 0,
      memberLimit: 0,
      notes: '',
      isHost: 0,
      isActive: 0,
      benefit: ['']
    },
    dataBenefit: []
  }),
  watch: {
    showModalCreate (value) {
      if (this.isEdit) {
        this.configValueForm()
      } else {
        this.dataPackageDetail = this.dataDefaultModalCreate
      }
    }
  },
  methods: {
    onClickAddBenefit () {
      const { dataPackageDetail } = this
      dataPackageDetail.benefit.push('')
      this.dataPackageDetail = { ...dataPackageDetail }
    },
    onClickRemoveBenefit (id) {
      const { dataPackageDetail } = this
      dataPackageDetail.benefit.splice(id, 1)
      this.dataPackageDetail = { ...dataPackageDetail }
    },
    onChangeModalCreate () {
      this.$emit('onChangeModalCreate')
    },
    onClickOptionsProvider () {
      this.$emit('onClickOptionsProvider')
    },
    onSubmitCreatePackage () {
      const {
        dataPackageDetail: {
          uid,
          providerUid,
          name,
          adminFee,
          price,
          memberLimit,
          notes,
          isHost,
          isActive,
          benefit
        }
      } = this
      this.$emit('onSubmitCreatePackage', {
        uid,
        providerUid,
        name,
        adminFee: parseInt(adminFee),
        price: parseInt(price),
        memberLimit: parseInt(memberLimit),
        notes,
        isHost: isHost ? 1 : 0,
        isActive: isActive ? 1 : 0,
        benefits: benefit
      })
    },
    onSubmitUpdatePackage () {
      const {
        dataPackageDetail: {
          uid,
          providerUid,
          name,
          adminFee,
          price,
          memberLimit,
          notes,
          isHost,
          isActive,
          benefit
        }
      } = this
      this.$emit('onSubmitUpdatePackage', {
        uid,
        providerUid,
        name,
        adminFee: parseInt(adminFee),
        price: parseInt(price),
        memberLimit: parseInt(memberLimit),
        notes,
        isHost: isHost ? 1 : 0,
        isActive: isActive ? 1 : 0,
        benefits: benefit
      })
    },
    configValueForm () {
      if (this.isEdit) {
        const { dataPackage } = this
        this.dataPackageDetail = {
          uid: dataPackage.uid,
          providerUid: dataPackage.providerUid,
          name: dataPackage.name,
          adminFee: dataPackage.adminFee,
          price: dataPackage.price,
          memberLimit: dataPackage.memberLimit,
          notes: dataPackage.notes,
          isHost: dataPackage.isHost,
          isActive: dataPackage.isActive
        }
        const newBenefit = []
        for (const benefit of this.dataPackage.benefits) {
          newBenefit.push(benefit.description)
        }
        this.dataPackageDetail.benefit = newBenefit
      }
    }
  }
}
</script>

<style>
.input-benefit {
  width: 400px;
}
</style>
