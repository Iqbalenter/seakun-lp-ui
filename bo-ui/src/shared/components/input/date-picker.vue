<template>
  <div class="form-group">
    <label :for="name">{{ label }}</label>
    <DatePicker
      v-model="inputValue"
      class="datepicker"
      input-class="mx-input datepickerinput"
      :name="name"
      :type="type"
      :format="formatDate"
      :class="[{'is-invalid' : error}]"
      :placeholder="placeholder"
      value-type="format"
      :disabled-date="disabledDate"
      :disabled="disabled"
      @focus="isShowOptions=true"
    />
    <small v-if="helper" class="form-text text-muted">{{ helper }}</small>
    <span class="error invalid-feedback">{{ error }}</span>
  </div>
</template>

<script>
import DatePicker from 'vue2-datepicker'
import 'vue2-datepicker/index.css'
export default {
  name: 'SelectSearch',
  components: {
    DatePicker
  },
  props: {
    name: {
      type: String,
      default: ''
    },
    initValue: {
      type: [String, Number],
      default: ''
    },
    label: {
      type: String,
      default: ''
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
      type: String,
      default: ''
    },
    formatDate: {
      type: String,
      default: 'YYYY-MM-DD'
    },
    disabledDate: {
      type: Function,
      default: undefined
    },
    dataList: {
      type: Array,
      default: () => ([{
        value: null,
        text: 'No record found'
      }])
    },
    disabled: {
      type: Boolean,
      default: false
    }
  },
  data: () => ({
    inputValue: '',
    isShowOptions: false
  }),
  computed: {
    dataFilter () {
      const { inputValue, dataList } = this
      return dataList?.filter(item => item.text?.toLowerCase().includes(inputValue.toLowerCase()))
    }
  },
  watch: {
    initValue (newVal, oldVal) {
      this.inputValue = newVal
    },
    inputValue (newValue, oldValue) {
      this.$emit('input', newValue)
    }
  },
  created () {
    this.inputValue = this.initValue
  },
  methods: {
    onClickOption (item) {
      if (item) {
        this.inputValue = item.text
        this.$emit('input', item.value)
        this.isShowOptions = false
      }
    }
  }
}
</script>

<style lang="scss" scoped>
  .form-group {
      display: flex;
      flex-direction: column;
      width: 100%;
      .mx-datepicker{
          width: 100%;
      }
  }
</style>
