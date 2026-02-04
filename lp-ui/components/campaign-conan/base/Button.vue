<template>
  <div :class="{ 'opacity-60': disabled }">
    <Button
      :class="`!min-h-12 md:!min-h-0 w-full  !text-sm lg:!text-base !font-semibold !leading-[100%] !py-3 md:!py-[14px] lg:!py-[8.5px] !border !rounded-[6px]  md:px-5  ${addClass} ${
        isLoading ? 'md:min-w-[170px]' : ''
      }  whitespace-nowrap ${themeStyle}`"
      @click="$emit('click')"
      :isLoading="isLoading"
      :disabled="disabled"
    >
      <div class="flex items-center justify-center gap-2">
        <p v-html="labelBtn" />
        <!-- <i v-if="isPending" class="fa-solid fa-circle-notch fa-spin"></i> -->

        <img
          v-if="isCompleted"
          src="/images/campaign/mission/completed.svg"
          alt="completed"
          class="w-5 h-5 md:w-4 md:h-4 lg:w-5 lg:h-5"
        />
        <slot />
      </div>
    </Button>
  </div>
</template>

<script>
import Button from '~/components/atoms/Button.vue';
export default {
  components: {
    Button,
  },
  props: {
    label: {
      type: String,
      default: 'Button',
    },
    addClass: {
      type: String,
      default: 'Button',
    },
    theme: {
      type: String,
      default: 'primary',
    },
    isLoading: {
      type: Boolean,
      default: false,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    isPending: {
      type: Boolean,
      default: false,
    },
    isCompleted: {
      type: Boolean,
      default: false,
    },
    isRejected: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    labelBtn() {
      if (this.isPending) {
        return 'In Review';
      }
      if (this.isCompleted) {
        return 'Completed';
      }
      return this.label;
    },
    themeStyle() {
      if (this.theme === 'dark') {
        return '!text-[#18CFAA] !bg-[#081A1C] !border-[#18CFAA]';
      }
      return '!text-white !bg-primary !border-primary';
    },
  },
};
</script>
