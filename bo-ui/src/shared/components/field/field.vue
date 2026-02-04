/* eslint-disable vue/no-parsing-error */
<template>
  <ValidationProvider
    v-slot="{ errors }"
    tag="div"
    :rules="rules"
    :name="name"
    :vid="vid"
    class="form-group"
  >
    <inputType
      :is="inputType"
      v-model="currentValue"
      :init-value="value"
      :value="value"
      :type="type"
      :label="label"
      :helper="helper"
      :placeholder="placeholder"
      :name="name"
      :error="errors[0]"
      :data-list="dataList"
      :disabled-date="disabledDate"
      :rows="rows"
      :format-date="formatDate"
      v-bind="$attrs"
      v-on="$listeners"
      @keyup.enter="handleOnEnter"
    />
  </ValidationProvider>
</template>

<script>

import { ValidationProvider } from 'vee-validate'
import { Input, SelectSearch, DatePicker, SelectOptions, InputFile, TextArea } from 'components/input'

export default {
  name: 'Field',
  components: {
    ValidationProvider,
    Input,
    SelectSearch,
    DatePicker,
    SelectOptions,
    TextArea,
    InputFile
  },
  props: {
    value: {
      type: [String, Number, Object],
      default: ''
    },
    rules: {
      type: [String, Object],
      default: ''
    },
    name: {
      type: String,
      default: ''
    },
    vid: {
      type: String,
      default: undefined
    },
    type: {
      type: String,
      default: 'text'
    },
    placeholder: {
      type: String,
      default: undefined
    },
    label: {
      type: String,
      default: ''
    },
    rows: {
      type: String,
      default: '3'
    },
    helper: {
      type: String,
      default: undefined
    },
    inputType: {
      type: String,
      default: 'Input'
    },
    disabledDate: {
      type: Function,
      default: undefined
    },
    dataList: {
      type: Array,
      default: () => ([])
    },
    formatDate: {
      type: String,
      default: 'YYYY-MM-DD'
    }
  },
  data: () => ({
    currentValue: ''
  }),
  watch: {
    currentValue (val) {
      // allows us to use v-model on our input.
      this.$emit('input', val)
    }
  },
  created () {
    this.currentValue = this.value
  },
  methods: {
    handleOnEnter (e) {
      this.$emit('enterKey', e)
    }
  }
}
</script>
