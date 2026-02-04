<template>
  <div class="card p-3 text-sm">
    <div class="form">
      <Field
        v-model="blogPayload.category"
        :value="blogPayload.category"
        input-type="SelectOptions"
        :data-list="categoryList"
        label="Category"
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
        v-model="blogPayload.metaTitle"
        :value="blogPayload.metaTitle"
        label="Meta Title"
        type="text"
        name="metaTitle"
        rules="required"
      />
      <Field
        v-model="blogPayload.permalink"
        :value="blogPayload.permalink"
        label="Permalink"
        type="text"
        name="permalink"
        rules="required"
      />

      <Field
        v-model="blogPayload.metaDesc"
        :value="blogPayload.metaDesc"
        label="Meta Description"
        type="text"
        name="metaDesc"
        rules="required"
      />
      <Field
        v-model="blogPayload.metaKeyword"
        :value="blogPayload.metaKeyword"
        label="Meta Keyword"
        type="text"
        name="metaKeyword"
        rules="required"
      />
      <Field
        v-model="blogPayload.publisherName"
        :value="blogPayload.publisherName"
        label="Publisher"
        type="text"
        name="publisher"
        rules="required"
      />
      <Field
        v-model="blogPayload.notes"
        :value="blogPayload.notes"
        label="Notes"
        type="text"
        name="notes"
      />
      <Toggle
        v-model="blogPayload.isTop"
        name="isTop"
        label="Editor's Pick"
        :true-value="1"
        :false-value="0"
        :checked="blogPayload.isTop === 1"
      />
    </div>
  </div>
</template>

<script>
import { Field } from 'components/field'
import { extend } from 'vee-validate'
import { required } from 'vee-validate/dist/rules'
import Toggle from 'components/input/togle'

extend('required', {
  ...required,
  message: 'This field is required'
})

export default {
  components: {
    Field,
    Toggle
  },
  props: {
    payload: {
      type: Object,
      required: true
    },
    categoryList: {
      type: Array,
      required: true
    }
  },
  computed: {
    blogPayload: {
      get () {
        return this.payload
      },
      set (value) {
        this.$emit('update:payload', value)
      }
    }
  }
}
</script>

<style></style>
