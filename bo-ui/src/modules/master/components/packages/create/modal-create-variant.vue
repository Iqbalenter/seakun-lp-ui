<template>
  <Modal :is-show="showModalCreate" title="Create Variant" @onClose="onChangeModalCreate">
    <div class="modal-body">
      <ValidationObserver v-slot="{ handleSubmit }">
        <Field
          v-model="variantData.name"
          :value="variantData.name"
          label="Name"
          type="name"
          name="name"
          rules="required"
        />
        <Row>
          <Column>
            <Field
              v-model="variantData.adminFee"
              :value="variantData.adminFee"
              label="Admin Fee"
              type="adminFee"
              name="adminFee"
              rules="required"
            />
          </Column>
          <Column>
            <Field
              v-model="variantData.price"
              :value="variantData.price"
              label="Price"
              type="price"
              name="price"
              rules="required"
            />
          </Column>
        </Row>
        <Field
          v-model="variantData.duration"
          :value="variantData.duration"
          label="Duration"
          type="number"
          name="duration"
          rules="required"
        />
        <Field
          v-model="variantData.notes"
          :value="variantData.notes"
          label="Notes"
          type="notes"
          name="notes"
          rules="required"
        />
        <Row class="mt-3">
          <Column class="col-3">
            <Toggle
              v-model="variantData.isHost"
              name="host"
              label="Host"
              :true-value="1"
              :false-value="0"
              :checked="variantData.isHost == 1"
            />
          </Column>
          <Column class="col-4">
            <Toggle
              v-model="variantData.isActive"
              name="active"
              label="Active"
              :true-value="1"
              :false-value="0"
              :checked="variantData.isActive == 1"
            />
          </Column>
          <Column class="col-4">
            <Toggle
              v-model="variantData.isDisplayed"
              name="displayed"
              label="Displayed"
              :true-value="1"
              :false-value="0"
              :checked="variantData.isDisplayed == 1"
            />
          </Column>
        </Row>
        <div class="mt-3 mb-3">
          <div v-if="variantData && variantData.benefits">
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
              v-for="(benefit,benId) in variantData.benefits"
              :key="benId"
              class="mt-1"
            >
              <div class="form-inline">
                <ValidationProvider v-slot="{ errors }" novalidate class="" rules="required">
                  <Input
                    v-model="variantData.benefits[benId]"
                    placeholder="Add Benefits"
                    name="benefits"
                    size="md"
                    :error="errors[0]"
                    class="mt-1"
                  />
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
            @click="handleSubmit(onSubmitVariant)"
          >
            Save
          </Button>
        </div>
      </ValidationObserver>
    </div>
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
    dataVariant: {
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
    variantData: {
      isEdit: false,
      name: '',
      adminFee: 0,
      price: 0,
      duration: 0,
      notes: '',
      isHost: false,
      isActive: false,
      isDisplayed: false,
      benefits: []
    },
    variantDataDefault: {
      isEdit: false,
      name: '',
      adminFee: 0,
      price: 0,
      notes: '',
      isHost: false,
      isActive: false,
      isDisplayed: false,
      benefits: []
    },
    dataBenefit: []
  }),
  watch: {
    showModalCreate (value) {
      if (this.isEdit) {
        this.configValueForm()
      } else {
        this.variantData = this.variantDataDefault
      }
    }
  },
  methods: {
    onClickAddBenefit () {
      const { variantData } = this
      variantData.benefits.push('')
      this.variantData = { ...variantData }
    },
    onClickRemoveBenefit (id) {
      const { variantData } = this
      variantData.benefits.splice(id, 1)
      this.variantData = { ...variantData }
    },
    onChangeModalCreate () {
      this.$emit('onChangeModalCreate')
    },
    onSubmitVariant () {
      const {
        variantData: {
          name,
          adminFee,
          price,
          notes,
          isActive,
          isHost,
          isDisplayed,
          duration,
          benefits
        }
      } = this
      this.$emit('onSubmitVariant', this.isEdit, {
        name,
        adminFee: parseInt(adminFee),
        price: parseInt(price),
        notes,
        duration: parseInt(duration),
        isActive: isActive ? 1 : 0,
        isHost: isHost ? 1 : 0,
        isDisplayed: isDisplayed ? 1 : 0,
        benefits
      })
    },
    configValueForm () {
      if (this.isEdit) {
        const { dataVariant } = this
        this.variantData = {
          uid: dataVariant.uid,
          providerUid: dataVariant.providerUid,
          name: dataVariant.name,
          adminFee: dataVariant.adminFee,
          price: dataVariant.price,
          memberLimit: dataVariant.memberLimit,
          notes: dataVariant.notes,
          isHost: dataVariant.isHost ? 1 : 0,
          isActive: dataVariant.isActive ? 1 : 0,
          duration: dataVariant.duration
        }
        const newBenefit = []
        for (const benefit of this.dataVariant.benefits) {
          newBenefit.push(benefit.description ? benefit.description : benefit)
        }
        this.variantData.benefits = newBenefit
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
