<template>
  <Modal :is-show="isShow" title="Add Variant" @onClose="closeModal">
    <ValidationObserver v-slot="{ handleSubmit }">
      <Field
        v-model="payload.name"
        :value="payload.name"
        label="Name"
        type="text"
        name="name"
        rules="required"
      />
      <Field
        v-model="payload.code"
        :value="payload.code"
        label="Code"
        type="text"
        name="code"
        rules="required"
      />
      <Field
        v-model="payload.price"
        :value="payload.price"
        label="Price"
        type="number"
        name="price"
      />

      <section v-for="(item, index) in sizeList" :key="index">
        <input
          :id="item.size"
          type="checkbox"
          :name="item.size"
          :checked="isCheked(item)"
          @change="handleCheckboxChange($event,item)"
        >
        <label :for="item.size" style="cursor: pointer;">{{ item.size }}</label>
      </section>

      <div>
        <p>Variant Image</p>
        <div v-if="payload.imageFile" class="d-flex align-items-start">
          <p class="file__name">
            {{ payload.imageFile.name }}
          </p>
          <IconDelete style="cursor: pointer;" @onClick="payload.imageFile = null" />
        </div>
        <InputFile
          v-else
          name="image"
          accept="image/*"
          placeholder="Add image"
          add-class="img-input"
          variant="long"
          :max="1"
          @onUploadFile="(e)=>onUploadImage(e,'imageFile')"
        />
      </div>
      <div class="mt-4">
        <p>Variant Icon</p>
        <div v-if="payload.iconFile" class="d-flex align-items-start">
          <p class="file__name">
            {{ payload.iconFile.name }}
          </p>
          <IconDelete style="cursor: pointer;" @onClick="payload.iconFile = null" />
        </div>
        <InputFile
          v-else
          name="image"
          accept="image/*"
          placeholder="Add image"
          add-class="img-input"
          variant="long"
          :max="1"
          @onUploadFile="(e)=>onUploadImage(e,'iconFile')"
        />
      </div>

      <div
        class="w-100 d-flex justify-content-between "
        style="margin-top: 32px;"
      >
        <Button
          @click="closeModal"
        >
          Cancel
        </Button>
        <Button
          type="button"
          variant="primary"
          :is-loading="isLoading"
          @click="handleSubmit(addVariant)"
        >
          Save
        </Button>
      </div>
    </ValidationObserver>
  </Modal>
</template>

<script>
import Modal from 'components/modal'
import { Field } from 'components/field'
import Button from 'components/button'

import { InputFile } from 'components/input'
import IconDelete from 'shared/components/icon/delete.vue'

import { ValidationObserver, extend } from 'vee-validate'
import { required } from 'vee-validate/dist/rules'
import MasterService from '../../services/master'

extend('required', {
  ...required,
  message: 'This field is required'
})

export default {

  components: {
    Modal,
    Field,
    Button,

    InputFile,
    IconDelete,
    ValidationObserver
  },
  props: {
    isShow: {
      type: Boolean,
      default: false
    },
    productUid: {
      type: String,
      default: ''
    }
  },
  data () {
    return {
      MasterService,
      payload: {
        name: '',
        code: '',
        price: 0,
        iconFile: null,
        imageFile: null,
        sizeUid: null,
        selectedSize: []
      },
      isFetchingSize: false,
      isLoading: false,
      sizeType: 'shirt',
      sizeList: []

    }
  },
  watch: {
    isShow: {
      handler (newVal) {
        if (newVal) {
          this.fetchSize()
        }
      },
      deep: true,
      immediate: true
    }
  },
  mounted () {
    this.MasterService = new MasterService()
  },
  methods: {
    closeModal () {
      this.$emit('onClose')
    },
    async fetchSize () {
      try {
        this.isFetchingSize = true
        const params = {
          type: this.sizeType
        }
        const getSizesRes = await this.MasterService.getSizes(params)
        const { data } = getSizesRes.data
        if (data) {
          const selecOptionsFormat = data.map((item) => {
            return {
              ...item,
              text: item.size,
              value: item.uid
            }
          })
          this.sizeList = selecOptionsFormat
        }
      } catch (error) {
        console.error({ error })
      } finally {
        this.isFetchingSize = false
      }
    },
    onUploadImage (e, type) {
      const file = e.target.files[0]
      if (file) {
        this.payload[type] = file
      }
    },

    async addVariant () {
      try {
        this.isLoading = true
        const { MasterService, productUid } = this
        const { imageFile, iconFile, selectedSize, price, name, code } = this.payload
        if (!imageFile || !iconFile || selectedSize.length === 0) {
          this.$notifier.showMessage({ content: 'Form must be complete', color: 'bg-danger', title: 'Error' })
          return
        }
        const formdata = new FormData()
        formdata.append('name', name)
        formdata.append('code', code)
        formdata.append('price', parseInt(price))
        formdata.append('sizeUids', selectedSize)
        formdata.append('imageFile', imageFile)
        formdata.append('iconFile', iconFile)

        const addVariantRes = await MasterService.createProductVariant(productUid, formdata)
        if (addVariantRes.status === 200) {
          this.$notifier.showMessage({ content: 'Variant is added successfully', color: 'bg-success', title: 'Success' })
          this.closeModal()
          this.$emit('refreshProduct')
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
        console.error({ error })
      } finally {
        this.isLoading = false
      }
    },
    isCheked ({ uid }) {
      return this.payload.selectedSize.some(item => item.uid === uid)
    },
    handleCheckboxChange (event, item) {
      if (event.target.checked) {
        this.payload.selectedSize.push(item.uid)
      } else {
        this.payload.selectedSize = this.payload.selectedSize.filter(size => size !== item.uid)
      }
    }
  }
}
</script>
<style scoped>
.file__name{
  font-size: 14px;
  font-weight: 500 !important;
  max-width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

}</style>
