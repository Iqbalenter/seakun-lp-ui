<template>
  <div class="mt-5">
    <p class="title">
      Variants
    </p>

    <div class="list__wrapper">
      <section
        v-for="(item, index) in productVariants"
        :key="index"
        class=" list__item"
        :class="isActiveCard(item)"
        role="button"
        @click="variantPreview = item"
      >
        <p>{{ item.name }}</p>
      </section>
      <Button
        type="button"
        variant="primary"
        class="px-2"
        @click="isShowAddVariantModal = !isShowAddVariantModal"
      >
        Add Variant
      </Button>
    </div>

    <div v-if="variantPreview" class="preview__container">
      <div>
        <section>
          <div v-if="variantPreview.iconUrl" class="preview__image__wrapper">
            <IconDelete
              style="position: absolute; top: 0; right: 0; cursor: pointer;"
              @onClick="deleteVariantImage('icon')"
            />

            <img
              :id="variantPreview.iconUrl"
              :src="variantPreview.iconUrl"
              :alt="variantPreview.code"
              class="preview__image"
            >

            <p class="label__image">
              Icon
            </p>
          </div>

          <InputFile
            v-else
            name="icon"
            accept="image/*"
            placeholder="Icon"
            :add-style="{minWidth: '100px !important', height:'100px !important'}"
            add-class="square"
            :max="1"
            @onUploadFile="(e)=>addVariantImage(e,'icon')"
          />
        </section>
        <section class="mt-4">
          <div v-if="variantPreview.imageUrl" class="preview__image__wrapper">
            <IconDelete
              style="position: absolute; top: 0; right: 0; cursor: pointer;"
              @onClick="deleteVariantImage('image')"
            />
            <a
              :href="variantPreview.imageUrl"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                :id="variantPreview.imageUrl"
                :src="variantPreview.imageUrl"

                :alt="variantPreview.code"
                class="preview__image"
              >

            </a>
            <p class="label__image">
              Image
            </p>
          </div>

          <InputFile
            v-else
            name="image"
            accept="image/*"
            placeholder="Image"

            :add-style="{minWidth: '100px !important', height:'100px !important'}"
            :max="1"
            @onUploadFile="(e)=>addVariantImage(e,'image')"
          />
        </section>
      </div>

      <div class="preview__desc" style="width: 100%;">
        <div class="d-flex align-items-center">
          <p class="privew__name">
            {{ variantPreview.name }}
          </p>
          <p role="button" class="ml-5 edit__size__btn" @click="onClickEditVariant">
            Edit
          </p>
        </div>
        <p class="preview__price">
          {{ toRupiah(variantPreview.price) }}
        </p>

        <div>
          <p class="font__size">
            Size:
          </p>
          <div v-if="variantPreview && variantPreview.productVariantSizes" class="space__y__size">
            <section
              v-for="(item, index) in variantPreview.productVariantSizes"
              :key="index"
              class="size__list"
              @click="selectedVariant = item"
            >
              <div style="display: flex; align-items: center; ">
                <p style="min-width: 20px;">
                  {{ item.size }}
                </p>
                <p>: {{ toRupiah( item.additionalPrice) }}</p>
                <p class="ml-1" :class="[item.isActive === 1 ?'active__size' :'inactive__size']">
                  | {{ item.isActive === 1 ? 'ON' :'OFF' }}
                </p>
              </div>
              <p class="edit__size__btn" role="button" @click="onClickEditSize(item)">
                Edit
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>

    <EditSize
      :data="editSizeData"
      :show-modal-edit="isShowEditsizeModal"
      @onClose="isShowEditsizeModal= !isShowEditsizeModal"
      @handleUpdated="updateVariantsize"
    />
    <AddVariants
      :is-show="isShowAddVariantModal"
      :product-uid="productUid"
      @onClose="isShowAddVariantModal = !isShowAddVariantModal"
      @refreshProduct="$emit('refreshProduct')"
    />
    <EditVariant
      :is-show="isShowEditVariant"
      :variant-data="variantPreview"
      @onClose="isShowEditVariant = !isShowEditVariant"
      @refreshVariant="handleSuccessfulVariantEdits"
    />
  </div>
</template>

<script>
import { toRupiah } from 'helper/utils/currency'
import IconDelete from 'shared/components/icon/delete.vue'
import Button from 'components/button'
import { InputFile } from 'components/input'
import MasterService from '../../services/master'
import EditSize from '../modal/EditSize.vue'
import AddVariants from '../modal/AddVariants.vue'
import EditVariant from '../modal/EditVariant.vue'

export default {
  components: {
    IconDelete,
    EditSize,
    Button,
    AddVariants,
    InputFile,
    EditVariant
  },
  props: {
    productVariants: {
      type: Array,
      default: () => []
    },
    productUid: {
      type: String,
      default: ''
    }
  },
  data () {
    return {
      MasterService,
      variantPreview: null,
      selectedVariant: null,
      imageFile: null,
      iconFile: null,
      isUploadingFile: false,
      isShowEditsizeModal: false,
      isShowAddVariantModal: false,
      isShowEditVariant: false,
      editSizeData: {}

    }
  },
  mounted () {
    this.MasterService = new MasterService()
    const { productVariants } = this
    if (productVariants && productVariants.length > 0) {
      this.variantPreview = productVariants[0]
      this.selectedVariant = productVariants[0]?.productVariantSizes[0]
    }
  },
  methods: {
    toRupiah,
    isActiveCard ({ uid }) {
      if (this.variantPreview) {
        return uid === this.variantPreview.uid ? 'item__active' : ''
      }
    },

    async deleteVariantImage (type) {
      try {
        const params = {
          uid: this.variantPreview.uid,
          type
        }
        const deleteRes = await this.MasterService.deleteVariantImage(params)
        if (deleteRes.status === 200) {
          this.$notifier.showMessage({
            content: `${type} deleted successfully`,
            color: 'bg-success',
            title: 'Success'
          })

          this.$emit('refresh')
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })

        console.error('error', error)
      }
    },
    async addVariantImage (event, type) {
      try {
        this.isUploadingFile = true
        const newFile = event.target.files[0]
        if (type === 'image') {
          this.imageFile = newFile
        } else {
          this.iconFile = newFile
        }
        const file = type === 'image' ? this.imageFile : this.iconFile

        const formData = new FormData()
        formData.append('file', file)

        const payload = {
          type,
          uid: this.variantPreview.uid,
          image: formData
        }

        const uploadRes = await this.MasterService.uploadVariantImage(payload)
        if (uploadRes.status === 200) {
          this.$notifier.showMessage({
            content: `${type} added successfully`,
            color: 'bg-success',
            title: 'Success'
          })

          this.$emit('refresh')
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })

        console.error({ error })
      } finally {
        this.isUploadingFile = false
      }
    },
    onClickEditSize (sizeData) {
      this.editSizeData = sizeData
      this.isShowEditsizeModal = !this.isShowEditsizeModal
    },
    updateVariantsize (val) {
      const { productVariantSizes } = this.variantPreview
      const foundVariant = productVariantSizes.find(item => item.uid === val.uid)

      if (foundVariant) {
        foundVariant.additionalPrice = val.additionalPrice
        foundVariant.isActive = val.isActive
        const filterVariantSize = productVariantSizes.filter(item => item.uid !== val.uid)
        const updateVariantSize = [...filterVariantSize, foundVariant]

        const sizeOrder = ['S', 'M', 'L', 'XL']
        this.variantPreview.productVariantSizes = updateVariantSize.sort((a, b) => sizeOrder.indexOf(a.size) - sizeOrder.indexOf(b.size))
      }
    },
    onClickEditVariant () {
      this.isShowEditVariant = !this.isShowEditVariant
    },
    handleSuccessfulVariantEdits (newVal) {
      this.isShowEditVariant = !this.isShowEditVariant
      const { price, name, code, isActive } = newVal
      this.variantPreview = {
        ...this.variantPreview,
        price,
        name,
        code,
        isActive
      }
    }

  }
}
</script>
<style scoped>
*{
    margin: 0px;
    padding: 0px;
}
.title{
    font-size: 18px;
    color: rgb(113 113 122);
    font-weight: 500;
    margin-bottom: 20px;
}
.list__wrapper{
    display: flex;
    gap:12px;
    margin: 24px 0px;
    flex-wrap: wrap;

}
.variants__icons{
    width: 50px;
    height: 50px;
    object-fit: contain;
    margin: 0 auto;
}
.list__item{
    border-radius: 8px;
    padding: 4px 8px;
    background-color: #AFE8DC;
    border: 1px solid #AFE8DC;
    min-width: 60px;
    text-align: center
}

.preview__image__wrapper{
  position: relative;
  padding: 8px;
  width: 110px;
  height: 110px;
  border: 1px solid #AFE8DC;
  border-radius: 8px;

}

.preview__container{
    display: flex;
    align-items: start;
    gap: 24px;
}
.privew__name{
    font-size: 20px;
    font-weight: 700;
}
.preview__price{
    font-size: 18px;
    font-weight: 700 ;

    color: #08A081;
}
.font__size{
    font-size: 18px;
    font-weight: 500;
    margin: 10px 0px;

}
.size__list{
  font-size: 14px !important;
  display: flex;
  justify-content: space-between;
  width: 100%;
}

.edit__size__btn{
  color: #08A081;
}
.item__active{
    border-color: #08A081 !important;
  }
  .preview__delete{
    position: absolute;
    top: 0;
    right: 0;
    cursor: pointer;
  }
  .preview__section{
    width:  100px;
    position: relative;
    display: flex;
    justify-content: center;
  }
  .add__image{
    height: 130px;
    font-size: 18px;
    font-weight: 700;
    color: #2d2d2d;

  }
  .input__file{
    position: absolute;
    top: 0px;
    left: 0px;
    right: 0px;
    bottom: 0px;
    cursor: pointer;
    opacity: 0;

  }
  .input__btn{
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 8px;
    position: relative;
    height: 100%;
  }
  .upload__wrapper{
    display: flex;
    height: 100%;
    align-items: center;
  }
  .file__name{
    font-size: 12px;
    font-weight: 500 !important;
    max-width: 120px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;

  }
  .post__btn{
    margin-top: 8px;
    text-align: center;
    font-size: 16px;
    font-weight: 500 !important;
    display: flex;
    justify-content: center;
    gap: 8px;
    border: 1px solid #08A081;
    background-color: #08A081;
    color: white;
    padding: 8px 16px;
    border-radius: 8px;
    cursor: pointer;
  }
  .space__y__size > * + *{
    margin-top: 12px;
  }
  .active__size{
    color: #08A081;
    font-weight: 500;
  }
  .inactive__size{
    color: red;
    font-weight: 500;
  }
  .preview__image{
    width: 75px;
    height: 75px;
    object-fit: contain;
    margin: 0 auto;
    display: block
  }
  .label__image{
    font-size: 14px;
    text-align: center;
    margin-top: 4px;
  }
</style>
