<template>
  <div class="space--y">
    <section>
      <p class="title">
        Sales Amount: {{ product.salesCount }}
      </p>
    </section>
    <Field
      v-model="product.name"
      :value="product.name"
      label="Name"
      type="text"
      name="name"
      rules="required|min:3"
    />
    <Field
      v-model="product.location"
      :value="product.location"
      label="Location"
      type="text"
      name="name"
      rules="required|min:3"
    />

    <Field
      v-model="product.permalink"
      :value="product.permalink"
      label="Permalink"
      type="text"
      name="permalink"
    />

    <ProductCategories
      v-if="productDetails"
      :product-categories="product.productCategories"
      @onChange="updateSelectedCategories"
    />
    <section v-if="product.isActive || product.isActive == 0">
      <p style="margin-bottom: 8px">
        Status:
      </p>

      <Toggle
        v-model="product.isActive"
        class="mb-4"
        label="Active"
        name="active"
        :true-value="1"
        :false-value="0"
        :checked="product.isActive === 1"
      />
    </section>

    <TextArea
      v-model="product.notes"
      :value="product.notes"
      :init-value="product.notes"
      label="Notes"
      type="text"
      name="notes"
    />
    <TextArea
      v-model="product.description"
      :value="product.description"
      :init-value="product.description"
      area-style="min-height:300px"
      label="Description"
      type="text"
      name="description"
    />

    <div class="action__details d-flex justify-content-end">
      <Button class="action__btn" variant="secondary" @click="resetField">
        Cancel
      </Button>
      <Button
        type="button"
        variant="primary"
        class="action__btn"
        :is-loading="isEditingProduct"
        @click="editProduct"
      >
        Save
      </Button>
    </div>
  </div>
</template>

<script>
import { Field } from 'components/field'
import { TextArea } from 'components/textarea'
import Toggle from 'components/input/togle'
import Button from 'components/button'
import MasterService from '../../services/master'
import ProductCategories from './ProductCategories.vue'

export default {
  components: {
    Toggle,
    Field,
    TextArea,
    Button,
    ProductCategories
  },
  props: {
    productDetails: {
      type: Object,
      default: () => {}
    }
  },
  data () {
    return {
      MasterService,
      product: {},
      isEditingProduct: false,
      selectedCategories: []
    }
  },
  mounted () {
    this.MasterService = new MasterService(this)
    this.product = this.productDetails
  },
  methods: {
    resetField () {
      this.product = { ...this.productDetails }
    },
    async editProduct () {
      try {
        this.isEditingProduct = true

        const {
          uid,
          name,
          type,
          location,
          description,
          spesification,
          permalink,
          isActive,
          notes,
          productCategories
        } = this.product

        const categoriesFormat = productCategories.map(item => item.uid)
        const payload = {
          categories: categoriesFormat,
          name,
          type,
          location,
          description,
          spesification,
          permalink,
          isActive,
          notes
        }

        const editRes = await this.MasterService.editProduct(uid, payload)
        if (editRes.status === 200) {
          this.$notifier.showMessage({
            content: 'Product updated successfully',
            color: 'bg-success',
            title: 'Success'
          })
        }
      } catch (error) {
        this.$notifier.showMessage({
          content: 'Error occured, Please try again later',
          color: 'bg-danger',
          title: 'Error'
        })
        console.error('error', error)
      } finally {
        this.isEditingProduct = false
      }
    },
    updateSelectedCategories (val) {
      this.product.productCategories = val
    }
    // formatWhatsAppText(text) {
    //   text = text.replace(/\*(.*?)\*/g, '<strong>$1</strong>')

    //   text = text.replace(/_(.*?)_/g, '<em>$1</em>')

    //   text = text.replace(/^- (.*?)$/gm, '<li>$1</li>')

    //   text = text.replace(/(<li>.*?<\/li>)/gs, '<ul>$1</ul>')

    //   text = text.replace(/\t/g, '<span class="indent"></span>')
    //   text = text.replace(/␣␣/g, '<span class="indent"></span>')

    //   text = text.replace(/\n/g, '<br>')

    //   return text
    // },
  }
}
</script>
<style scoped>
* {
  margin: 0px;
  padding: 0px;
}

.space--y {
  margin-top: 20px !important;
}
.space--y > * + * {
  margin-top: 12px;
}
.action__btn {
  width: 100px;
  height: 44px;
}
.action__details {
  gap: 24px;
}
.title {
  font-size: 18px;
  color: rgb(113 113 122);
  font-weight: 500;
  margin-bottom: 20px;
}
</style>
