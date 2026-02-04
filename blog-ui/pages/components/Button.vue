<template>
  <button
    type="button"
    :class="classBtn"
    v-bind="$attrs"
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
import { computed } from 'vue';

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
  },
  setup(props, { emit }) {
    // Computed property for the button's class
    const classBtn = computed(() => {
      return `btn btn-${props.variant} ${
        props.size ? 'btn-' + props.size : ''
      } ${props.shape === 'pill' ? '!rounded-full' : ''} ${
        props.addClass ? props.addClass : ''
      }`;
    });

    // Method to handle button click
    const handleOnClick = (e) => {
      emit('click', e);
    };

    return {
      classBtn,
      handleOnClick,
    };
  },
};
</script>

<style  scoped>
button:disabled {
  border: 1px solid #a9e0d5 !important;
  background-color: #a9e0d5 !important;
  color: #ffffff !important;
}
button:hover:disabled {
  border: 1px solid #a9e0d5 !important;
  background-color: #a9e0d5 !important;
  color: #ffffff !important;
}
.fa {
  margin-left: -12px;
  margin-right: 8px;
}
</style>
