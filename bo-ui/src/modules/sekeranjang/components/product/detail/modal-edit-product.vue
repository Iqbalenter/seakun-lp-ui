<template>
  <Modal :is-show="showModal" size="modal-xl" title="Edit Order" @onClose="onCloseModalEdit">
    <ValidationObserver v-slot="{ handleSubmit }">
      <div class="pb-2">
        <Row>
          <Column class="col-sm-6">
            <div>
              <Field
                v-model="dataProduct.name"
                :value="dataProduct.name"
                label="Product Name"
                name="name"
                rules="required"
              />
              <Field
                v-model="dataProduct.brand"
                :value="dataProduct.brand"
                label="Brand"
                name="brand"
                rules="required"
              />
              <Field
                v-model="dataProduct.productUrl"
                :value="dataProduct.productUrl"
                label="Product Link"
                name="productUrl"
                rules="required"
              />
              <Field
                v-model="dataProduct.description"
                :value="dataProduct.description"
                input-type="TextArea"
                rows="8"
                label="Description"
                name="description"
                rules="required"
              />
            </div>
          </Column>
          <Column class="col-sm-6">
            <div>
              <Field
                v-model="dataProduct.price"
                :value="dataProduct.price"
                label="Price"
                name="price"
                rules="required|numeric"
              />
              <Field
                v-model="dataProduct.jointPrice"
                :value="dataProduct.jointPrice"
                label="Joint Price"
                name="jointPrice"
                rules="required|numeric"
              />
              <Row>
                <Column>
                  <Field
                    id="promo-start"
                    v-model="dataProduct.promoStartAt"
                    :value="dataProduct.promoStartAt"
                    label="Promo Start Date"
                    input-type="DatePicker"
                    name="promoStartAt"
                  />
                </Column>
                <Column>
                  <Field
                    v-model="dataProduct.promoEndAt"
                    :value="dataProduct.promoEndAt"
                    label="Promo End Date"
                    input-type="DatePicker"
                    name="promoEndAt"
                    :rules="`afterPromoStart:${dataProduct.promoStartAt}`"
                  />
                </Column>
              </Row>
              <Row class="mt-1">
                <Column>
                  <Field
                    v-model.number="dataProduct.promoType"
                    :value="dataProduct.promoType"
                    input-type="SelectOptions"
                    :data-list="PROMO_TYPE_LIST"
                    label="Promo Type"
                    name="promoType"
                    @chooseOption="onClickPromoType"
                  />
                </Column>
                <Column>
                  <Field
                    v-model.number="dataProduct.status"
                    :value="dataProduct.status"
                    input-type="SelectOptions"
                    :data-list="PRODUCT_STATUS_LIST"
                    label="Status"
                    name="status"
                  />
                </Column>
              </Row>
              <Field
                v-model="dataProduct.quota"
                :value="dataProduct.quota"
                label="Total Member"
                name="quota"
                rules="required"
                :disabled="(dataProduct.promoType == 1)"
              />
              <Field
                v-model="dataProduct.notes"
                :value="dataProduct.notes"
                label="Notes"
                name="notes"
              />
            </div>
          </Column>
        </Row>
      </div>
      <div class="modal-footer justify-content-between">
        <Button
          :disabled="isLoading"
          @click="onCloseModalEdit"
        >
          Close
        </Button>
        <Button
          type="button"
          variant="primary"
          :is-loading="isLoading"
          :disabled="isLoading"
          @click="handleSubmit(onSubmitUpdateOrder)"
        >
          Save changes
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
import { ValidationObserver, extend } from 'vee-validate'
import { required, numeric } from 'vee-validate/dist/rules'
import Button from 'components/button'
import { Modal } from 'components/modal'
import { Field } from 'components/field'
import moment from 'moment'
import { PROMO_TYPE_LIST, PRODUCT_STATUS_LIST } from 'sekeranjang/constant/referential.js'

extend('required', {
  ...required,
  message: 'This field is required'
})
extend('numeric', {
  ...numeric,
  message: 'This field must consist of positive numbers only'
})
extend('afterPromoStart', (value, arg) => {
  if (moment(value).endOf('day').unix() > moment(arg[0]).unix() || arg[0] === '') {
    return true
  }
  return 'End date must be after start date'
})

export default {
  name: 'ModalEdit',
  components: {
    ValidationObserver,
    Row,
    Column,
    Field,
    Button,
    Modal
  },
  props: {
    showModal: {
      type: Boolean,
      default: false
    },
    isLoading: {
      type: Boolean,
      default: false
    },
    dataDetailProduct: {
      type: Object,
      default: () => {}
    }
  },
  data: () => ({
    moment,
    PROMO_TYPE_LIST,
    PRODUCT_STATUS_LIST,
    dataProduct: {
      uid: '',
      name: '',
      brand: '',
      status: null,
      promoType: null,
      quota: null,
      description: '',
      productUrl: '',
      promoStartAt: '',
      promoEndAt: '',
      price: null,
      jointPrice: null,
      notes: ''
    }
  }),
  watch: {
    showModal (value) {
      if (value) {
        this.configValueForm()
      }
    }
  },
  methods: {
    onCloseModalEdit () {
      this.$emit('onCloseModalEdit')
    },
    onClickPromoType (type) {
      if (type === 1) {
        this.dataProduct.quota = 2
      }
    },
    onSubmitUpdateOrder () {
      const {
        dataProduct: {
          uid,
          name,
          brand,
          status,
          promoType,
          quota,
          description,
          productUrl,
          promoStartAt,
          promoEndAt,
          price,
          jointPrice,
          notes
        }
      } = this
      const payload = {
        uid,
        name,
        brand,
        status: parseInt(status),
        promoType: parseInt(promoType),
        quota: parseInt(quota),
        description,
        productUrl,
        promoStartAt: promoStartAt ? moment(promoStartAt).unix() : '',
        promoEndAt: promoEndAt ? moment(promoEndAt).endOf('day').unix() : '',
        price: parseInt(price),
        jointPrice: parseInt(jointPrice),
        notes
      }
      this.$emit('onSubmitUpdateProduct', payload)
    },
    configValueForm () {
      if (this.dataDetailProduct) {
        const { data } = this.dataDetailProduct
        this.dataProduct = {
          uid: data.uid,
          name: data.name,
          brand: data.brand,
          status: data.Status?.refId,
          promoType: data.promoType?.refId,
          quota: data.quota,
          description: data.description,
          productUrl: data.productUrl,
          promoStartAt: data.promoStartAt === 0 ? '' : moment.unix(data.promoStartAt).format('YYYY-MM-DD'),
          promoEndAt: data.promoEndAt === 0 ? '' : moment.unix(data.promoStartAt).format('YYYY-MM-DD'),
          price: data.price,
          jointPrice: data.jointPrice,
          notes: data.notes
        }
      }
    }
  }
}
</script>

<style>

</style>
