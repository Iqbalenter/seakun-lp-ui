<template>
  <Modal :is-show="isShow" title="Add Product" @onClose="closeModal">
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
        v-model="payload.location"
        :value="payload.location"
        label="Location"
        type="text"
        name="location"
        rules="required"
      />
      <section v-for="(item, index) in categoryList" :key="index">
        <input
          :id="item.name"
          type="radio"
          name="category"
          @change="handleCheckboxChange($event,item)"
        >
        <label :for="item.name" style="cursor: pointer;">{{ item.name }}</label>
      </section>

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
          @click="handleSubmit(addProduct)"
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
    ValidationObserver
  },
  props: {
    isShow: {
      type: Boolean,
      default: false
    }
  },
  data () {
    return {
      MasterService,
      payload: {
        name: '',
        location: '',
        category: ''
      },
      isLoading: false,
      categoryList: [],
      categoryListParams: {
        page: 1,
        limit: 10
      }

    }
  },
  mounted () {
    this.MasterService = new MasterService(this)
    this.getCategoryList()
  },
  methods: {
    closeModal () {
      this.$emit('onClose')
    },
    handleCheckboxChange (e, val) {
      this.payload.category = val.uid
    },
    async getCategoryList () {
      try {
        const { MasterService, categoryListParams } = this
        const getRes = await MasterService.getCategories(categoryListParams)
        const { data } = getRes.data
        if (data) {
          this.categoryList = data
        }
      } catch (error) {
        console.error({ error })
      }
    },
    async addProduct () {
      try {
        this.isLoading = true
        const { payload, MasterService } = this
        const createRes = await MasterService.createMerchandiseProduct(payload)
        if (createRes.status === 200) {
          this.$notifier.showMessage({ content: 'Product is added successfully', color: 'bg-success', title: 'Success' })
          this.closeModal()
          this.$emit('refresh')
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
        console.error({ error })
      } finally {
        this.isLoading = false
      }
    }
  }
}
</script>
