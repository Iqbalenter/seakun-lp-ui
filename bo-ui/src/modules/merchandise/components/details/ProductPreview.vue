<template>
  <div>
    <div class="preview__wrapper bg-primary">
      <img v-if="currentPreview" :src="currentPreview.fileUrl" :alt="currentPreview.fileName" class="preview__image">
    </div>
    <div class="list__container">
      <div class="scroll__container hide-scrollbar">
        <div class="list__card">
          <section
            v-for="(item,idx) in imageList"
            :key="idx"
            class="list__item"
            :class="{'item__active': item.uid === currentPreview.uid}"
            style="width: max-content;"
          >
            <IconDelete class="delete__icon" role="button" @onClick="deleteImage(item.uid)" />
            <img role="button" :src="item.fileUrl" :alt="item.fileName" style="width: 100%; height: 100%; object-fit: contain" @click="currentPreview = item">
          </section>
        </div>
      </div>
      <div style="width: max-content;">
        <section v-if="!uploadFile" class="upload__btn bg-primary">
          <input type="file" name="input-image" class="input__file" @change="handleFileUpload">
          <p>Add</p>
          <IconPlus color="#ffff" />
        </section>
        <section v-else class="action__wrapper">
          <Button
            type="button"
            variant="primary"
            class="upload__btn "
          >
            <div role="button" @click="uploadImage">
              <div v-if="!isLoading" class="flex--center">
                <p class="truncate">
                  {{ uploadFile.name }}
                </p>
                <IconSend color="#ffff" />
              </div>
              <div v-else class="flex--center">
                Loading...
              </div>
            </div>
          </Button>
          <Button variant="secondary" class="upload__btn" @click="uploadFile = null">
            Delete
            <IconDelete />
          </Button>
        </section>
      </div>
    </div>
    <ProductVariants :product-uid="productUid" :product-variants="productVariants" @refresh="$emit('onRefresh')" @refreshProduct="$emit('onRefresh')" />
  </div>
</template>

<script>
import IconPlus from 'shared/components/icon/plus-circle.vue'

import IconDelete from 'shared/components/icon/delete.vue'
import IconSend from 'shared/components/icon/send.vue'
import Button from 'components/button'
import MasterService from '../../services/master'
import ProductVariants from '../../components/details/ProductVariants.vue'

export default {
  components: {
    IconPlus,
    IconDelete,
    IconSend,
    Button,
    ProductVariants

  },
  props: {
    productImages: {
      type: Array,
      default: () => []
    },
    productUid: {
      type: String,
      default: ''
    },
    productVariants: {
      type: Array,
      default: () => []
    }
  },
  data () {
    return {
      MasterService,
      currentPreview: null,
      imageList: null,
      uploadFile: null,
      isLoading: false
    }
  },
  computed: {
    imageUrl () {
      const { currentPreview } = this
      if (currentPreview) {
        return currentPreview.fileUrl
      }
      return ''
    }
  },
  watch: {
    productImages: {
      handler (newVal) {
        if (newVal) {
          this.currentPreview = newVal[0]
        }
      },
      deep: true,
      immediate: true
    }
  },
  mounted () {
    this.MasterService = new MasterService()
    this.imageList = this.productImages
  },
  methods: {
    handleFileUpload (event) {
      const file = event.target.files[0]

      this.uploadFile = file
    },
    async uploadImage () {
      try {
        this.isLoading = true
        const { MasterService, uploadFile, productUid } = this

        const formData = new FormData()
        formData.append('files', uploadFile)

        const uploadRes = await MasterService.uploadProductImage(productUid, formData)
        if (uploadRes.status === 200) {
          this.$notifier.showMessage({
            content: 'Image added successfully',
            color: 'bg-success',
            title: 'Success'
          })
          this.$emit('getProduct')
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
        console.error('error', error)
      } finally {
        this.isLoading = false
      }
    },
    async deleteImage (imageUid) {
      try {
        const deleteRes = await this.MasterService.deleteProductImage(imageUid)
        if (deleteRes.status === 200) {
          this.$notifier.showMessage({
            content: 'Image is deleted',
            color: 'bg-success',
            title: 'Success'
          })
          this.imageList = this.productImages.filter(item => item.uid !== imageUid)
          if (imageUid === this.currentPreview.uid) {
            this.currentPreview = this.imageList ? this.imageList[0] : null
          }
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
        console.error('error', error)
      }
    }
  }
}
</script>
<style lang="scss" scoped>

*{
    margin: 0px;
    padding: 0px;
}
.preview__image{
    width: 100%;
    height: 100%;
    object-fit: contain;
}
.preview__wrapper{
    width: 100%;
    height: 300px;
    padding: 16px;
    border-radius: 12px;
}

.list__card{
    display: flex;
    gap: 16px;
}
.list__item{
    padding: 12px 16px;
   min-width: 100px;
   max-width: 100px;
    min-height: 80px;
    max-height: 80px;
    border-radius: 8px;
   border: 1px solid #AFE8DC;
    position: relative;
    background-color: #AFE8DC;
}
.list__container{
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 20px;
    position: relative;
}
.upload__btn{
    position: relative;
    display: flex;
    gap: 8px;
    align-items: center;
    border-radius: 8px;
    padding: 12px;
    font-weight: 700;
    cursor: pointer;
    white-space: nowrap;
}
.upload__btn p {
    color: white;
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
.action__wrapper{
  display: flex ;
  align-items: center;
  gap: 8px;
}
.truncate{
  max-width: 80px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.flex--center{
  display: flex;
  align-items: center;
  gap: 4px;
  width: max-content;
}
.delete__icon{
  position: absolute;
  top: 4px;
  right: 4px;
}

.scroll__container{
  overflow-x: scroll;
  margin-right: 20px;
}

.item__active{
  border-color: #08A081;
}

</style>
