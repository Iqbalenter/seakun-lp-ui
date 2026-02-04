<template>
  <ValidationObserver v-slot="{ handleSubmit }">
    <Modal :is-show="showModalCreate" title="Create New Blog Post" @onClose="onCloseHandler">
      <div>
        <Field
          v-model="blogPayload.category"
          :value="blogPayload.category"
          input-type="SelectOptions"
          :data-list="categoryList"
          label="Choose Category"
          name="category"
        />
        <Field
          v-model="blogPayload.title"
          :value="blogPayload.title"
          label="Title"
          type="text"
          name="title"
          rules="required"
        />
        <Field
          v-model="blogPayload.notes"
          :value="blogPayload.notes"
          label="Notes"
          type="text"
          name="notes"
        />
      </div>
      <template #modal-footer>
        <div class="w-100 d-flex justify-content-between">
          <Button
            :disabled="isLoadingCreateBlog"
            @click="onCloseHandler"
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="primary"
            :is-loading="isLoadingCreateBlog"
            :disabled="!blogPayload.category || !blogPayload.title"
            @click="handleSubmit(onSubmitCreateBlog)"
          >
            Create Post
          </Button>
        </div>
      </template>
    </Modal>
  </ValidationObserver>
</template>

<script>
import { ValidationObserver, extend } from 'vee-validate'
import { required } from 'vee-validate/dist/rules'
import Button from 'components/button'
import Modal from 'components/modal'
import { Field } from 'components/field'

extend('required', {
  ...required,
  message: 'This field is required'
})

export default {
  name: 'ModalCreate',
  components: {
    ValidationObserver,
    Field,
    Button,
    Modal
  },
  props: {
    showModalCreate: {
      type: Boolean,
      default: false
    },
    isLoadingCreateBlog: {
      type: Boolean,
      default: false
    },
    categoryList: {
      type: Array,
      default: () => []
    }
  },
  data: () => ({
    blogPayload: {
      title: '',
      category: '',
      notes: ''
    }
  }),
  methods: {
    onChangeModalCreate () {
      this.$emit('onChangeModalCreate')
    },
    onCloseHandler () {
      this.$emit('onChangeModalCreate')
    },
    onSubmitCreateBlog () {
      this.$emit('onSubmitCreateBlog', this.blogPayload)
    }
  }
}
</script>

  <style>
  .checkbox-lg {
    transform : scale(1.5);
  }
  </style>
