<template>
  <Modal :is-show="showModal" size="modal-xl" title="Edit Image" @onClose="onCloseModalImage">
    <div v-if="!isLoading" class="d-flex justify-content-center align-items-start img-container">
      <div v-for="(image, id) in productImages" :key="id" class="position-relative">
        <div class="img-con">
          <img class=" m-0 object-cover-center" :src="image.popFile" alt="product image">
        </div>
        <p class="text-center mt-2">
          {{ image.sequence }}
        </p>
        <div class="action-box">
          <div class="edit-btn" role="button" @click="(image.isEditSequence = true)">
            <font-awesome-icon class="fa-sm action-icon" :icon="['fas', 'pen']" />
          </div>
          <div class="del-btn" role="button" @click="onClickDeleteImage(image)">
            <font-awesome-icon class="fa-sm action-icon" :icon="['fa', 'times']" />
          </div>
        </div>
        <div v-if="image.isEditSequence" class="seq-container">
          <div class="seq-box">
            <div class="text-primary seq-input">
              <font-awesome-icon role="button" class="fa-sm action-icon" :icon="['fas', 'caret-left']" @click="reduceSequence(id)" />
              <p class="text-black m-0">
                {{ image.tempSequence }}
              </p>
              <font-awesome-icon role="button" class="fa-sm action-icon" :icon="['fas', 'caret-right']" @click="image.tempSequence++" />
            </div>
            <div class="edit-btn" role="button" @click="onClickEditSequence(image)">
              <font-awesome-icon class="fa-sm action-icon" :icon="['fas', 'check']" />
            </div>
            <div class="del-btn" role="button" @click="(image.isEditSequence = false)">
              <font-awesome-icon class="fa-sm action-icon" :icon="['fas', 'times']" />
            </div>
          </div>
        </div>
      </div>
      <InputFile
        name="image"
        placeholder="Add images"
        add-class="img-input"
        variant="square"
        :max="5"
        :datas="productImages"
        :error="errorImage"
        @onUploadFile="onUploadImages"
      />
    </div>
    <div v-else class="loader-list">
      <Shimmer class="shimmer-img" />
      <Shimmer class="shimmer-img" />
      <Shimmer class="shimmer-img" />
    </div>
    <div class="modal-footer justify-content-end">
      <Button
        :disabled="isLoading"
        @click="onCloseModalImage"
      >
        Close
      </Button>
    </div>
  </Modal>
</template>

<script>
import { Modal } from 'components/modal'
import Shimmer from 'components/shimmer'
import { InputFile } from 'components/input'
import { mapGetters } from 'vuex'
import Button from 'components/button'

export default {
  name: 'ModalEditImage',
  components: {
    Modal,
    Shimmer,
    InputFile,
    Button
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
    dataImages: {
      type: Array,
      default: () => []
    }
  },
  data: () => ({
    productImages: [],
    errorImage: ''
  }),
  computed: {
    ...mapGetters({
      productDetail: 'sekeranjangProduct/getProductDetail'
    })
  },
  watch: {
    dataImages (value) {
      if (value) {
        this.configValueForm(value)
      }
    }
  },
  methods: {
    onCloseModalImage () {
      this.$emit('onCloseModalImage')
    },
    reduceSequence (id) {
      if (this.productImages[id].tempSequence > 1) {
        this.productImages[id].tempSequence--
      }
    },
    configValueForm (data) {
      if (data.length > 0) {
        this.productImages = data.map((item) => {
          return {
            ...item,
            tempSequence: item.sequence,
            isEditSequence: false
          }
        })
      }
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
    onUploadImages (e) {
      const file = e.target.files[0]
      this.validationForm('image')
      if (this.errorImage === '') {
        this.onSubmitAddImage(file)
      }
    },
    onSubmitAddImage (file) {
      const formData = new FormData()
      formData.append('sekeranjangUID', this.productDetail.data.uid)
      formData.append('image', file)

      this.$emit('onSubmitAddImage', formData)
    },
    onClickEditSequence (image) {
      const payload = {
        productUid: image.sekeranjangUid,
        imageUid: image.uid,
        sequence: image.tempSequence
      }
      this.$emit('onSubmitEditSequence', payload)
    },
    onClickDeleteImage (data) {
      const payload = {
        uid: data.uid,
        productUid: data.sekeranjangUid,
        fileName: data.fileName,
        sequence: data.sequence
      }
      this.$emit('onClickDeleteImage', payload)
      this.validationForm('image')
    }
  }
}
</script>

<style scoped>
.img-container {
  gap: 10px;
}
.img-con {
  width: 150px;
  height: 150px;
  border-radius: 20px;
  overflow: hidden;
  background-color: rgb(190, 190, 190);
}
.action-box {
  position: absolute;
  top: 5px;
  right: 5px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 5px;
}
.edit-btn {
  padding: 0 !important;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 25px;
  height: 25px;
  border: 1px solid white;
  border-radius: 7px;
  background-color: #86D0C1;
  color: white;
}
.del-btn {
  padding: 0 !important;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 25px;
  height: 25px;
  border: 1px solid white;
  border-radius: 7px;
  background-color: red;;
  color: white;
}
.action-icon {
  margin: 0 !important;
}
.loader-list {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
}
.shimmer-img {
  width: 150px;
  height: 150px;
  border-radius: 20px;
}
.seq-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 150px;
  height: 150px;
  border-radius: 20px;
  background-color: black;
  display: flex;
  justify-content: center;
  align-items: center;
}
.seq-box {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 5px;
}
.seq-input {
  width: 75px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: white;
  border-radius: 10px;
  padding: 5px 10px;
}
</style>
