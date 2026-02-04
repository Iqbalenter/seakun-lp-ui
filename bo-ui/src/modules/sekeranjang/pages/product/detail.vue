<template>
  <div class="p-4 position-relative">
    <div v-if="!productDetail.loading">
      <div class="d-flex align-items-center overflow-hidden text-sm">
        <nuxt-link class="back-link mr-2" to="/sekeranjang/product">
          Product
        </nuxt-link>
        <p class="mb-0 mr-2">
          >
        </p>
        <p class="mb-0 one-line">
          {{ product.name }}
        </p>
      </div>
      <div class="d-flex align-items-center mt-4">
        <Labels v-if="product.Status && product.Status.refId === 1" class="label-green" variant="yellow" :text="product.Status.value" />
        <Labels v-else-if="product.Status && product.Status.refId === 2" class="label-green" variant="green" :text="product.Status.value" />
        <Labels v-else-if="product.Status && product.Status.refId === 3" class="label-green" variant="red" :text="product.Status.value" />
        <Labels v-if="product.isSeakun === 1" class="label-green ml-2" variant="white" text="by Seakun" />
        <Labels v-else class="label-green ml-2" variant="white" text="by Customer" />
        <Labels v-if="product.promoEndAt === 0 || (product.promoEndAt && moment().unix() < product.promoEndAt)" class="label-green ml-2" variant="green" text="Available" />
        <Labels v-else class="label-green ml-2" variant="red" text="Expired" />
      </div>
      <div class="d-flex justify-content-between align-items-end">
        <h1 class="w-75">
          {{ product.name }}
        </h1>
        <h1 class="w-25 text-right text-secondary">
          {{ toRupiah(product.finalPrice, 0) }}
        </h1>
      </div>
      <Row class="product-grid mt-2">
        <Column>
          <ImageSection :images="product.images" @onClickEditImage="onClickEditImage" />
          <div class="white-section shadow-sm mt-4">
            <h5 class="font-weight-bold section-title">
              Product Detail
            </h5>
            <hr>
            <div class="d-flex align-items-center info-box">
              <p class="w-25">
                Code
              </p>
              <p role="button" class="text-primary" @click="clickCopyHandler(product.sekeranjangCode)">
                {{ product.sekeranjangCode }}
              </p>
            </div>
            <div class="d-flex align-items-center info-box">
              <p class="w-25">
                Brand
              </p>
              <p>{{ product.brand }}</p>
            </div>
            <div class="d-flex align-items-center info-box">
              <p class="w-25">
                Status
              </p>
              <p v-if="product.Status">
                {{ product.Status.value }}
              </p>
            </div>
            <div v-if="product.promoType" class="d-flex align-items-center info-box">
              <p class="w-25">
                Promo
              </p>
              <p>{{ product.promoType.value }}</p>
            </div>
            <div class="d-flex align-items-center info-box">
              <p class="w-25">
                Promo Period
              </p>
              <p v-if="product.promoStartAt && product.promoEndAt">
                {{ moment.unix(product.promoStartAt).format('DD MMM YYYY') }} - {{ moment.unix(product.promoEndAt).format('DD MMM YYYY') }}
              </p>
              <p v-else-if="!product.promoStartAt && product.promoEndAt">
                until {{ moment.unix(product.promoEndAt).format('DD MMM YYYY') }}
              </p>
              <p v-else>
                -
              </p>
            </div>
            <div class="d-flex align-items-center info-box">
              <p class="w-25">
                Quota
              </p>
              <p>{{ product.quota }}</p>
            </div>
            <div class="d-flex align-items-center info-box">
              <p class="w-25">
                Posted at
              </p>
              <p>{{ moment.unix(product.createdAt).format('DD MMM YYYY') }}</p>
            </div>
            <div class="d-flex align-items-center info-box">
              <p class="w-25">
                Posted by
              </p>
              <p v-if="product.isSeakun === 1">
                Seakun
              </p>
              <p v-else>
                Customer
              </p>
            </div>
            <div class="d-flex align-items-center info-box">
              <p class="w-25">
                Link
              </p>
              <a :href="product.productUrl" target="_blank" class="one-line mt-0 link-product w-75">
                {{ product.productUrl }}
              </a>
            </div>
            <div class="d-flex align-items-start info-box">
              <p class="w-25">
                Notes
              </p>
              <p v-if="product.notes" class="w-75">
                {{ product.notes }}
              </p>
              <p v-else>
                -
              </p>
            </div>
            <div class="d-flex align-items-start info-box">
              <p class="w-25">
                Description
              </p>
              <div v-if="product.description" class="w-75">
                <p v-for="(desc, id) in description" :key="id" class="desc-list">
                  {{ desc }}
                </p>
              </div>
              <p v-else>
                -
              </p>
            </div>
          </div>
        </Column>
        <Column>
          <div>
            <div class="white-section shadow-sm">
              <h5 class="font-weight-bold section-title">
                Price Detail
              </h5>
              <hr>
              <div class="d-flex align-items-center info-box">
                <p class="w-25">
                  Original Price
                </p>
                <p>{{ toRupiah(product.price, 0) }}</p>
              </div>
              <div class="d-flex align-items-center info-box">
                <p class="w-25">
                  Joint Price
                </p>
                <p>{{ toRupiah(product.jointPrice, 0) }}</p>
              </div>
              <div class="d-flex align-items-center info-box">
                <p class="w-25">
                  Admin Fee
                </p>
                <p>{{ toRupiah(product.adminFee, 0) }}</p>
              </div>
              <div class="d-flex align-items-center info-box">
                <p class="w-25">
                  Final Price
                </p>
                <p>{{ toRupiah(product.finalPrice, 0) }}</p>
              </div>
            </div>
            <div v-if="product.Publisher" class="white-section shadow-sm mt-3">
              <h5 class="font-weight-bold section-title">
                Uploader Detail
              </h5>
              <hr>
              <div class="d-flex align-items-center info-box">
                <p class="w-25">
                  Name
                </p>
                <p>{{ product.Publisher.name }}</p>
              </div>
              <div class="d-flex align-items-center info-box">
                <p class="w-25">
                  Email
                </p>
                <p>{{ product.Publisher.email }}</p>
              </div>
              <div class="d-flex align-items-center info-box">
                <p class="w-25">
                  Phone
                </p>
                <p role="button" class="text-primary" @click="clickCopyHandler(product.Publisher.phone)">
                  {{ product.Publisher.phone }}
                </p>
              </div>
              <div class="d-flex align-items-start info-box">
                <p class="w-25">
                  Address
                </p>
                <p v-if="product.Publisher.address" class="w-75">
                  {{ product.Publisher.address }}
                </p>
                <p v-else>
                  -
                </p>
              </div>
            </div>
          </div>
        </Column>
      </Row>
      <div class="btn-edit shadow" role="button" @click="onClickEditProduct">
        <IconEdit color="white" />
      </div>
    </div>
    <ModalEditProduct
      :show-modal="isShowModalEdit"
      :is-loading="isLoadingEditProduct"
      :data-detail-product="productDetail"
      @onCloseModalEdit="onCloseModalEdit"
      @onSubmitUpdateProduct="onSubmitUpdateProduct"
    />
    <ModalEditImage
      :data-images="productImages.list"
      :show-modal="isShowModalImage"
      :is-loading="productImages.loading"
      @onCloseModalImage="onCloseModalImage"
      @onClickDeleteImage="onClickDeleteImage"
      @onSubmitAddImage="onSubmitAddImage"
      @onSubmitEditSequence="onSubmitEditSequence"
    />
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
import ModalEditProduct from 'sekeranjang/components/product/detail/modal-edit-product.vue'
import ModalEditImage from 'sekeranjang/components/product/detail/modal-edit-image.vue'
import { mapActions, mapGetters } from 'vuex'
import ImageSection from 'sekeranjang/components/product/detail/image-section.vue'
import { toRupiah } from 'helper/utils/currency'
import moment from 'moment'
import Labels from 'components/label'
import { ModalConfirmation } from 'components/modal'
import IconEdit from 'shared/components/icon/edit.vue'

export default {
  components: {
    ImageSection,
    Row,
    Column,
    Labels,
    ModalEditProduct,
    ModalConfirmation,
    ModalEditImage,
    IconEdit
  },
  layout: 'navigation',
  middleware: ['authorize'],
  data () {
    return {
      moment,
      productUid: ''
    }
  },
  computed: {
    ...mapGetters({
      productDetail: 'sekeranjangProduct/getProductDetail',
      productImages: 'sekeranjangProduct/getProductImages',
      isLoadingEditProduct: 'sekeranjangProduct/getLoadingEditProduct',
      isShowModalEdit: 'sekeranjangProduct/getShowModalEdit',
      isShowModalImage: 'sekeranjangProduct/getShowModalImage'
    }),
    product () {
      return this.productDetail.data
    },
    description () {
      const desc = this.productDetail.data.description.split('\n')
      return desc
    }
  },
  mounted () {
    const { id } = this.$route.params
    this.productUid = id
    this.fetchProductByUid(id)
  },
  methods: {
    ...mapActions({
      fetchProductByUid: 'sekeranjangProduct/fetchProductByUid',
      fetchImageByProductUid: 'sekeranjangProduct/fetchImageByProductUid',
      updateProduct: 'sekeranjangProduct/updateProduct',
      updateProductStatus: 'sekeranjangProduct/updateProductStatus',
      updateShowModalEdit: 'sekeranjangProduct/updateShowModalEdit',
      updateShowModalImage: 'sekeranjangProduct/updateShowModalImage',
      addProductImage: 'sekeranjangProduct/addProductImage',
      updateImageSequence: 'sekeranjangProduct/updateImageSequence',
      deleteImage: 'sekeranjangProduct/deleteImage'
    }),
    onClickEditProduct () {
      this.updateShowModalEdit(true)
    },
    onCloseModalEdit () {
      this.updateShowModalEdit(false)
    },
    onSubmitUpdateProduct (payload) {
      this.updateProduct({ uid: payload.uid, params: payload })
    },
    onCloseModalImage () {
      this.updateShowModalImage(false)
    },
    onClickEditImage () {
      this.fetchImageByProductUid(this.productUid)
      this.updateShowModalImage(true)
    },
    onSubmitAddImage (payload) {
      this.addProductImage(payload)
    },
    async onClickDeleteImage (param) {
      const confirmation = await this.$refs.modalConfirmation.show({
        title: 'Confirmation',
        message: `Apakah kamu yakin ingin menghapus foto ${param.sequence}?`,
        isDanger: false
      })
      if (confirmation) {
        this.deleteImage({ uid: param.uid, fileName: param.fileName, productUid: param.productUid })
      }
    },
    onSubmitEditSequence (payload) {
      this.updateImageSequence(payload)
    },
    clickCopyHandler (value) {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(value).then(
          () => {
            this.$notifier.showMessage({ content: 'Copied to clipboard', color: 'bg-success', title: 'Success' })
          },
          err => console.error(err)
        )
      } else {
        this.fallbackCopyText(value)
      }
    },
    fallbackCopyText (value) {
      const textArea = document.createElement('textarea')
      textArea.value = value

      // Avoid scrolling to bottom
      textArea.style.top = '0'
      textArea.style.left = '0'
      textArea.style.position = 'fixed'

      document.body.appendChild(textArea)
      textArea.focus()
      textArea.select()

      try {
        const successful = document.execCommand('copy')
        if (successful) {
          this.$notifier.showMessage({ content: 'Copied to clipboard', color: 'bg-success', title: 'Success' })
        }
      } catch (err) {
        console.error('Fallback: Oops, unable to copy', err)
      }
      document.body.removeChild(textArea)
    },
    toRupiah
  }
}
</script>

<style>
.back-link {
  background-color: transparent;
  color: #52AF9C !important;
}
.product-grid {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
  gap: 20px;
}
.img-product {
  width: 150px;
  height: 150px;
  overflow: hidden;
}
.white-section {
  background-color: white;
  padding: 20px 30px;
  border-radius: 20px;
}
.section-title {
  margin-bottom: -8px;
}
.info-box {
  margin-top: 10px;
  line-height: 20px;
  overflow: hidden;
}
.info-box p {
  margin-bottom: 0 !important;
}
.link-product {
  line-break: break-all !important;
}
.desc-list {
  padding-bottom: 5px !important;
}
.btn-edit {
  position: fixed;
  right: 25px;
  bottom: 25px;
  background-color: #86D0C1;
  width: 75px;
  height: 75px;
  display: flex;
  justify-content: center;
  align-items: center;
  color: white;
  border-radius: 50%;
  z-index: 2;
}
</style>
