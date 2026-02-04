<template>
  <button
    :type="type"
    :class="classBtn"
    v-bind="$props"
    @click="handleOnClick"
    :disabled="isLoading || disabled"
  >
    <div v-if="isLoading">
      <div>
        <i class="fa-solid fa-circle-notch fa-spin"></i>
        Loading...
      </div>
    </div>
    <div v-else-if="label">
      {{ label }}
    </div>
    <div v-else :class="contentClass">
      <slot></slot>
    </div>
  </button>
</template>

<script>
export default {
  name: 'Button',
  props: {
    variant: {
      type: String,
      default: null,
    },
    size: {
      type: String,
      default: null,
    },
    label: {
      type: String,
      default: '',
    },
    isLoading: {
      type: Boolean,
      default: false,
    },
    shape: {
      type: String,
      default: '',
    },
    addClass: {
      type: String,
      default: '',
    },
    contentClass: {
      type: String,
      default: '',
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    type: {
      type: String,
      default: 'button',
    },
  },
  data() {
    return {
      classBtn: `btn btn-${this.variant} ${
        this.size ? 'btn-' + this.size : ''
      } ${this.shape === 'pill' ? '!rounded-full' : ''} ${
        this.addClass ? this.addClass : ''
      }`,
    };
  },
  methods: {
    handleOnClick(e) {
      this.$emit('click', e);
    },
  },
};
</script>

<style scoped>
button:disabled {
  border: 1px solid #08a081 !important;
  background-color: #08a081 !important;
  color: #ffffff !important;
  opacity: 60%;
}
button:hover:disabled {
  border: 1px solid #08a081 !important;
  background-color: #08a081 !important;
  color: #ffffff !important;
}
.fa {
  margin-left: -12px;
  margin-right: 8px;
}
</style>
