<template>
  <div @click="onClick">
    <section v-if="checkboxValue">
      <CheckedBoxSmall
        class="cursor-pointer"
        :class="addClass"
        v-if="variant === 'small'"
      />
      <CheckedBox class="cursor-pointer" :class="addClass" v-else />
    </section>
    <section v-else>
      <UncheckBoxSmall
        class="cursor-pointer"
        :class="addClass"
        v-if="variant === 'small'"
      />
      <UncheckBox class="cursor-pointer" :class="addClass" v-else />
    </section>
  </div>
</template>

<script>
import CheckedBox from '~/assets/images/icon/checked-box.svg?inline';
import CheckedBoxSmall from '~/assets/images/icon/checked-box-small.svg?inline';
import UncheckBox from '~/assets/images/icon/uncheck-box.svg?inline';
import UncheckBoxSmall from '~/assets/images/icon/uncheck-box-small.svg?inline';
export default {
  components: {
    CheckedBox,
    CheckedBoxSmall,
    UncheckBox,
    UncheckBoxSmall,
  },
  data() {
    return {
      checkboxValue: false,
    };
  },
  props: {
    addClass: {
      typeof: String,
      default: '',
    },
    variant: {
      typeof: String,
      default: 'normal',
    },
    isCheked: {
      typeof: Boolean,
      default: false,
    },
  },
  watch: {
    isCheked: {
      handler(value) {
        this.checkboxValue = value;
      },
      immediate: true,
    },
  },
  methods: {
    handleCheckbox(e) {
      this.$emit('getval', this.checkboxValue);
    },
    onClick() {
      this.checkboxValue = !this.checkboxValue;
      this.$emit('getval', this.checkboxValue);
    },
    triggerClick() {
      this.onClick();
    },
  },
};
</script>
