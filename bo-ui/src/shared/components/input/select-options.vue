<template>
  <div>
    <label :for="name">{{ label }}</label>
    <select
      v-model="currentValue"
      class="form-control"
      :class="{ high : variant === 'high' }"
      :disabled="disabled"
      @change="chooseOption(currentValue)"
    >
      <option v-if="title" :disabled="titleDisabled" value="">
        {{ title }}
      </option>
      <option
        v-for="(data,index) in dataDropDown"
        :key="index"
        :value="data.value"
        :disabled="data.disabled"
        :class="['form-control',{'is-invalid' : error}]"
      >
        {{ data.text }}
      </option>
    </select>
    <small v-if="helper" class="form-text text-muted">{{ helper }}</small>
    <small v-if="error.isError" class="text-danger">{{ error.message }}</small>
  </div>
</template>

<script>
export default {
  name: 'Input',
  props: {
    value: {
      type: [String, Number, Object],
      default: ''
    },
    isLoading: {
      type: Boolean,
      default: false
    },
    name: {
      type: String,
      default: ''
    },
    label: {
      type: String,
      default: ''
    },
    title: {
      type: String,
      default: ''
    },
    variant: {
      type: String,
      default: ''
    },
    titleDisabled: {
      type: Boolean,
      default: false
    },
    helper: {
      type: String,
      default: ''
    },
    placeholder: {
      type: String,
      default: ''
    },
    type: {
      type: String,
      default: ''
    },
    error: {
      type: Object,
      default: () => ({
        isError: false,
        message: 'This field is required'
      })
    },
    initValue: {
      type: [String, Number, Object],
      default: ''
    },
    disabled: {
      type: Boolean,
      default: false
    },
    dataList: {
      type: Array,
      default: () => ([{
        value: null,
        text: 'No record found',
        disabled: true
      }])
    },
    resetValue: {
      type: Boolean,
      default: false
    }
  },
  data: () => ({
    currentValue: ''
  }),
  computed: {
    dataDropDown () {
      const loading = [{
        value: 0,
        text: 'Please wait...',
        disabled: true
      }]
      if (this.isLoading) {
        return loading
      } else {
        return this.dataList
      }
    }
  },

  watch: {

    value (val) {
      this.currentValue = val
    },

    currentValue (val) {
      this.$emit('input', val)
      this.$emit('onClickOption', val)
    },

    initValue (val) {
      this.currentValue = val
    },

    resetValue (newVal) {
      if (newVal) {
        this.currentValue = ''
      }
    }
  },
  created () {
    this.currentValue = this.value || this.initValue
  },
  methods: {
    chooseOption (value) {
      this.$emit('chooseOption', value)
    },
    onInput (e) {
      this.$emit('input', e.target.value)
    }
  }
}
</script>

<style scoped>
.form-control {
  border-radius: 8px !important;
  padding-left: 15px;
}
.text-danger {
  color: red;
}
.high {
  height: 50px !important;
}
</style>
