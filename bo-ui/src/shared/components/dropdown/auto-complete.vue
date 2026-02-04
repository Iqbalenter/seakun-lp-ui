<template>
  <div>
    <p v-if="label" style="font-size: 16px; width: fit-content;" @click="onClickLabel">
      {{ label }}
    </p>
    <section class="input__wrapper">
      <div v-if="isSearchable">
        <input
          ref="inputSearch"
          v-model="inputValue.key"
          type="text"
          class="input__style"
          :placeholder="placeholder"
          :disabled="disabled"
          @input="filterOption"
          @blur="checkValue"
          @focus="isShowOption = true"
          @click="isShowOption = true"
        >
      </div>
      <div v-else class="dropdown" :class="{'dropdown--disabled': disabled}" @click="onClickDropdown">
        <p v-if="selectedOption">
          {{ selectedOption.key }}
        </p>
        <p v-else style=" color: #a0a3bd;">
          {{ placeholder }}
        </p>
      </div>
      <div ref="chevron" class="chevron" @click="toggleChevron">
        <NewChevron :is-open="isShowOption" />
      </div>

      <!-- Option Modal -->
      <div class="option__wrapper hide-scrollbar" :class="[isShowOption ? 'show__modal' : 'hide__modal']">
        <ul class="ul__style">
          <li v-for="(item, index) in dropdownOption" :key="index" @click="onSelect(item)">
            {{ item.key }}
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>

<script>
import NewChevron from '../icon/new-chevron.vue'

export default {
  components: {
    NewChevron
  },
  props: {
    value: { // untuk v-model
      type: [String, Object],
      default: null
    },
    label: {
      type: String,
      default: ''
    },
    disabled: {
      type: Boolean,
      default: false
    },
    name: {
      type: String,
      default: ''
    },
    placeholder: {
      type: String,
      default: 'Placeholder'
    },
    option: {
      type: Array,
      default: () => []
    },
    isSearchable: {
      type: Boolean,
      default: false
    },
    initValue: {
      type: String,
      default: ''
    }
  },
  data () {
    return {
      inputValue: {
        key: '',
        value: ''
      },
      isShowOption: false,
      dropdownOption: [],
      selectedOption: null
    }
  },
  watch: {
    option: {
      handler (value) {
        if (value) {
          this.dropdownOption = [...value]
          this.syncValue(this.value || this.initValue)
        }
      },
      immediate: true
    },
    value: {
      handler (newVal) {
        this.syncValue(newVal)
      },
      immediate: true
    }
  },
  methods: {
    syncValue (val) {
      if (!val) {
        this.selectedOption = null
        this.inputValue = { key: '', value: '' }
        return
      }
      const findValue = this.option.find(item =>
        typeof val === 'object' ? item.value === val.value : item.value === val
      )
      if (findValue) {
        this.selectedOption = findValue
        this.inputValue = { ...findValue }
      }
    },
    filterOption () {
      const filterValue = this.inputValue.key.trim().toLowerCase()
      this.dropdownOption = filterValue.length > 0
        ? this.option.filter(item => String(item.key).toLowerCase().includes(filterValue))
        : [...this.option]
    },
    onSelect (data) {
      this.selectedOption = { ...data }
      this.inputValue = { ...data }
      this.isShowOption = false
      this.$emit('input', data.value)
      this.$emit('onSelect', data)
    },
    toggleChevron (event) {
      if (this.disabled) { return }
      event.stopPropagation()
      this.isShowOption = !this.isShowOption
    },
    onClickDropdown () {
      if (!this.disabled) {
        this.isShowOption = !this.isShowOption
      }
    },
    onClickLabel () {
      if (this.isSearchable && !this.disabled) {
        this.$refs.inputSearch.focus()
      }
    },
    checkValue () {
      setTimeout(() => {
        if (
          document.activeElement !== this.$refs.inputSearch &&
          !this.$refs.chevron.contains(document.activeElement)
        ) {
          this.isShowOption = false
        }
        if (this.selectedOption && this.selectedOption.value !== this.inputValue.value) {
          this.inputValue = { key: '', value: '' }
          this.selectedOption = null
          this.$emit('input', null) // reset value ke parent juga
        }
      }, 200)
    }
  }
}
</script>

  <style scoped>
  * {
    margin: 0px;
    padding: 0px;
  }
  .input__style {
    border: 1px solid #a0a3bd66;
    height: 40px;
    border-radius: 6px;
    padding: 12px 28px 12px 12px;
    width: 100%;
  }

  .dropdown{
    border: 1px solid #a0a3bd66;
    height: 40px;
    border-radius: 6px;
    padding: 12px 28px 12px 12px;
    width: 100%;
    display: flex;
    align-items: center;
    cursor: pointer;

  }
  .dropdown--disabled{
    background-color: #A0A3BD26 !important;
    color: #A0A3BD !important;
  }

  .input__style:focus {
    outline: none;
  }
  .input__style::placeholder {
    color: #a0a3bd;
    opacity: 1;
  }
  .input__wrapper {
    position: relative;
    margin-top: 12px;
    transition-timing-function: linear;
  }
  .chevron {
    position: absolute;
    bottom: 50%;
    transform: translateY(50%);
    right: 12px;
    cursor: pointer;
  }
  .option__wrapper {
    position: absolute;
    right: 0;
    left: 0;
    top: 100%;
    background-color: #ffff;
    z-index: 20;
    max-height: 300px;
    overflow-y: scroll;
    overflow: hidden;
    box-shadow: 0px 2px 15px 0px #66738f1f;
    transition-property: all;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 300ms;
    padding-right: 12px;
    padding-left: 12px;
  }
  .ul__style > * + * {
    margin-top: 8px;
  }
  li {
    list-style: none;
    font-size: 14px;
    cursor: pointer;
  }
  li:hover {
    color: #08a081;
  }
  .show__modal {

    max-height: 300px;
    padding-top: 12px;
    padding-bottom: 12px;
  }
  .hide__modal {
    height: 0px;
  }
  </style>
