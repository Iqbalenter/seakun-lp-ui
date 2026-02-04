<template>
  <div ref="selectForm" class="select-form">
    <label :for="name">{{ label }}</label>
    <div class="select-form__filter position-relative">
      <input
        v-model="inputValue"
        :name="name"
        :type="type"
        :class="['form-control',{'is-invalid' : error}]"
        :placeholder="placeholder"
        :disabled="disabled"
        autocomplete="off"
        @change="onChangeInput(inputValue)"
        @focus="isShowOptions=true"
      >
      <img src="/images/atoms/chevron-down.svg" alt="">
      <!-- <font-awesome-icon icon="chevron-down" /> -->
      <ul v-if="isShowOptions" class="dropdown-menu show elevation-2">
        <li v-for="item in dataFilter" :key="item.value" class="dropdown-item" @click="onClickOption(item)">
          {{ item.text }}
        </li>
      </ul>
      <small v-if="helper" class="form-text text-muted">{{ helper }}</small>
      <small v-if="error" class="text-danger">{{ error }}</small>
      <small v-if="errorSearch" class="text-danger">
        {{ errorSearch }}
      </small>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SelectSearch',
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
    isShowOptions: false,
    errorSearch: ''
  }),
  computed: {
    dataFilter () {
      const { inputValue, dataList } = this
      return dataList?.filter(item => item.text?.toLowerCase().includes(inputValue.toLowerCase()))
    }
  },
  watch: {
    dataList (val) {
      const indexSelected = val.findIndex(data => (data.value === this.initValue))
      this.onClickOption(val[indexSelected])
    },
    dataFilter (val) {
      if (val.length === 0) {
        this.errorSearch = 'Invalid input'
      } else {
        this.errorSearch = ''
      }
    },
    initValue (newVal, oldVal) {
      if (newVal !== null && newVal !== oldVal) {
        const indexSelected = this.dataList?.findIndex(data => (data.value === newVal))
        this.onClickOption(this.dataList[indexSelected])
      }
      if (newVal === '') {
        this.inputValue = ''
      }
    },
    inputValue (val) {
      this.onChangeInput(val)
      if (!val) {
        this.errorSearch = 'This field is required'
      }
    }
  },
  mounted () {
    document.addEventListener('mousedown', this.detectClickOutsideElement)
  },
  beforeUnmount () {
    document.removeEventListener('mousedown', this.detectClickOutsideElement)
  },
  created () {
    if (this.initValue !== null) {
      const indexSelected = this.dataList?.findIndex(data => (data.value === this.initValue))
      this.onClickOption(this.dataList[indexSelected])
    }
  },
  methods: {
    onChangeInput (value) {
      this.$emit('onChangeInput', value)
    },
    detectClickOutsideElement (event) {
      if (!(this.$refs.selectForm && this.$refs.selectForm.contains(event.target))) { this.isShowOptions = false }
    },
    onClickOption (item) {
      if (item) {
        this.inputValue = item.text
        this.$emit('input', item.value)
        this.$emit('onClickOption', item)
        this.isShowOptions = false
      }
    }
  }
}
</script>
<style lang="scss" scoped>
.dropdown-menu{
    width: 100%;
}
.select-form {
    &__filter{
        position: relative;
        img {
             position: absolute;
             top: 32%;
             right: 5px;
             width: 16px;
        }
    }
    .dropdown-menu{
        width: 100%;
        max-height:300px;
        overflow-y: auto;
    }
    .dropdown-item {
        cursor: pointer;
    }
}
</style>
