<template>
  <div>
    <ValidationObserver v-slot="{ handleSubmit }">
      <div class="content-header mb-2">
        <Container fluid>
          <Row>
            <Column class="col-sm-6">
              <h1 class="m-0 text-dark">
                Create Product
              </h1>
            </Column>
          </Row>
        </Container>
      </div>
      <section class="content">
        <Container fluid>
          <Card>
            <template #card-body>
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
                    <Row>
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
                    <div>
                      <p class="mb-2">
                        Product Images
                      </p>
                      <div v-if="(productImages.length > 0)" class="img-container my-3">
                        <div v-for="(photo, id) in productImages" :key="id" class="position-relative">
                          <div class="btn-img-del" role="button" @click="onClickDeleteImage(id)">
                            <font-awesome-icon class="fa-lg" :icon="['fa', 'times-circle']" />
                          </div>
                          <div class="img-box">
                            <img class="object-cover-center" :src="imageUrl(photo)" alt="product image">
                          </div>
                        </div>
                      </div>
                      <InputFile
                        name="image"
                        placeholder="Add images"
                        :max="5"
                        :datas="productImages"
                        :error="errorImage"
                        multiple
                        @onUploadFile="onUploadImages"
                      />
                    </div>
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
                          v-model="promoStart"
                          :value="promoStart"
                          label="Promo Start Date"
                          input-type="DatePicker"
                          name="promoStart"
                        />
                      </Column>
                      <Column>
                        <Field
                          v-model="promoEnd"
                          :value="promoEnd"
                          label="Promo End Date"
                          input-type="DatePicker"
                          name="promoEnd"
                          :rules="`afterPromoStart:${promoStart}`"
                        />
                      </Column>
                    </Row>
                    <Field
                      v-model="dataProduct.notes"
                      class="mt-1"
                      :value="dataProduct.notes"
                      label="Notes"
                      name="notes"
                    />
                    <Field
                      v-model="dataProduct.description"
                      :value="dataProduct.description"
                      input-type="TextArea"
                      rows="10"
                      label="Description"
                      name="description"
                      rules="required"
                    />
                  </div>
                  <Row class="pt-3">
                    <Column class="col-6">
                      <Button
                        class="w-100"
                        type="button"
                        variant="outline-primary"
                        @click="onClickCancel"
                      >
                        Cancel
                      </Button>
                    </Column>
                    <Column class="col-6">
                      <Button
                        class="w-100"
                        type="button"
                        variant="primary"
                        @click="handleSubmit(onSubmitCreateProduct)"
                      >
                        Create Product
                      </Button>
                    </Column>
                  </Row>
                </Column>
              </Row>
            </template>
          </Card>
        </Container>
      </section>
    </ValidationObserver>

    <ModalConfirmation
      ref="modalConfirmation"
    />
  </div>
</template>

<script>
import { ValidationObserver, extend } from 'vee-validate'
import { required, numeric } from 'vee-validate/dist/rules'
import Card from 'components/card/card'
import { Field } from 'components/field'
import { InputFile } from 'components/input'
import Button from 'components/button'
import {
  Container,
  Row,
  Column
} from 'components/grid/'
import { mapActions } from 'vuex'
import moment from 'moment'
import { PROMO_TYPE_LIST, PRODUCT_STATUS_LIST } from 'sekeranjang/constant/referential.js'
import { ModalConfirmation } from 'components/modal'

extend('required', {
  ...required,
  message: 'This field is required'
})
extend('numeric', {
  ...numeric,
  message: 'This field must be numbers only'
})
extend('afterPromoStart', (value, arg) => {
  if (moment(value).endOf('day').unix() > moment(arg[0]).unix() || arg[0] === '') {
    return true
  }
  return 'End date must be after start date'
})

export default {
  components: {
    ValidationObserver,
    Container,
    Row,
    Column,
    Field,
    Button,
    Card,
    InputFile,
    ModalConfirmation
  },
  layout: 'navigation',
  data () {
    return {
      moment,
      PROMO_TYPE_LIST,
      PRODUCT_STATUS_LIST,
      promoStart: '',
      promoEnd: '',
      productImages: [],
      dataProduct: {
        name: '',
        brand: '',
        description: '',
        promoType: 1,
        productUrl: '',
        quota: 2,
        status: 1,
        price: '',
        jointPrice: '',
        notes: '',
        promoStartAt: '',
        promoEndAt: ''
      },
      isLoading: false,
      image: '',
      errorImage: ''
    }
  },
  methods: {
    ...mapActions({
      fetchCreateProduct: 'sekeranjangProduct/addProduct'
    }),
    onSubmitCreateProduct () {
      this.validationForm('image')
      if (this.errorImage === '') {
        this.CreateProduct()
      }
    },
    onClickPromoType (type) {
      if (type === 1) {
        this.dataProduct.quota = 2
      }
    },
    imageUrl (file) {
      return URL.createObjectURL(file)
    },
    onClickDeleteImage (id) {
      this.productImages.splice(id, 1)
      this.validationForm('image')
    },
    onUploadImages (e) {
      const files = e.target.files;
      [...files].forEach((file) => {
        if (this.productImages.length < 5) {
          this.productImages.push(file)
        }
      })
      this.validationForm('image')
    },
    validationForm (param) {
      if (param === 'image') {
        if (this.productImages.length > 0) {
          this.errorImage = ''
        } else {
          this.errorImage = 'image is required (min: 1)'
        }
      }
    },
    CreateProduct () {
      const {
        dataProduct,
        promoStart,
        promoEnd
      } = this
      const formData = new FormData()

      formData.append('name', dataProduct.name)
      formData.append('brand', dataProduct.brand)
      formData.append('promoType', dataProduct.promoType)
      formData.append('status', dataProduct.status)
      formData.append('description', dataProduct.description)
      formData.append('notes', dataProduct.notes)
      formData.append('quota', dataProduct.quota)
      formData.append('productUrl', dataProduct.productUrl)
      formData.append(
        'promoStartAt',
        promoStart ? moment(promoStart).unix() : dataProduct.promoStartAt
      )
      formData.append(
        'promoEndAt',
        promoEnd
          ? moment(promoEnd).endOf('day').unix()
          : dataProduct.promoEndAt
      )
      formData.append('price', parseInt(dataProduct.price))
      formData.append('jointPrice', parseInt(dataProduct.jointPrice))
      this.productImages.forEach((image) => {
        formData.append('image', image)
      })

      this.fetchCreateProduct(formData)
    },
    async onClickCancel () {
      const confirmation = await this.$refs.modalConfirmation.show({
        title: 'Confirmation',
        message: 'Apakah kamu yakin? Data tidak akan tersimpan.',
        isDanger: false
      })
      if (confirmation) {
        this.$router.push('/sekeranjang/product')
      }
    }
  }
}

</script>

<style>
.img-container {
  display: flex;
  align-items:center;
  gap: 15px;
  flex-wrap: wrap;
}
.img-box {
  position: relative;
  z-index: 0;
  width: 100px;
  height: 100px;
  overflow: hidden;
  border-radius: 10px;
}
.btn-img-del {
  position: absolute;
  top: -7px;
  right: -7px;
  display: flex;
  justify-content: center;
  align-items: center !important;
  background-color: white;
  color: red;
  border-radius: 50%;
  z-index: 2;
}
</style>
