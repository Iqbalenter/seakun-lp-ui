<template>
  <div @click="onClick">
    <section v-if="isChecked">
      <img
        :src="variant === 'small' ? '/images/icons/checked-box-small.svg' : '/images/icons/checked-box.svg'"
        class="cursor-pointer"
        :class="addClass"
        alt="Checked Box"
      />
    </section>
    <section v-else>
      <img
        :src="variant === 'small' ? '/images/icons/uncheck-box-small.svg' : '/images/icons/uncheck-box.svg'"
        class="cursor-pointer"
        :class="addClass"
        alt="Unchecked Box"
      />
    </section>
  </div>
</template>

<script>
import { ref } from 'vue';


export default {
  props: {
    addClass: {
      type: String,
      default: '',
    },
    variant: {
      type: String,
      default: 'normal',
    },
  },
  setup(props, { emit }) {
    const isChecked = ref(false);

    const onClick = () => {
      isChecked.value = !isChecked.value;
      emit('getval', isChecked.value);
    };

    const triggerClick = () => {
      onClick();
    };

    return {
      isChecked,
      onClick,
      triggerClick,
    };
  },
};
</script>
