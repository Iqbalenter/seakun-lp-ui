<template>
  <transition :name="transitionName">
    <section
      v-if="showNotification"
      class="transition-all ease-in-out duration-700 w-fit max-w-[250px] md:max-w-[350px] text-[11px] md:text-sm border border-[#ADE7DB] bg-[#C7FCF1F2] rounded-[5px] border-l-[5px] border-l-[#18C4A1] p-2 md:px-4 md:py-3"
    >
      <p class="font-semibold" v-if="data && data.name">
        <span class="capitalize">{{ data.name }}</span> telah berdonasi
        <span class="text-primary"> {{ currencyFormat(data.nominal) }}</span>
      </p>
      <p class="font-semibold" v-if="data && data.nominal"></p>

      <p v-if="data && data.message" class="line-clamp-2 mt-1">
        “{{ data.message }}”
      </p>
    </section>
  </transition>
</template>

<script>
import { currencyFormat } from '~/helpers/word-transformation.js';

export default {
  props: {
    data: {
      type: Object,
      default: () => {},
    },
  },
  data() {
    return {
      showNotification: false,
      transitionName: 'slide-in',
    };
  },
  watch: {
    data: {
      immediate: true,
      handler(newValue, oldValue) {
        if (newValue !== oldValue) {
          this.triggerTransition();
        }
      },
    },
  },
  methods: {
    triggerTransition() {
      this.transitionName = 'slide-out';
      this.showNotification = false;

      setTimeout(() => {
        this.transitionName = 'slide-in';
        this.showNotification = true;
      }, 200);
    },
    currencyFormat,
  },
};
</script>

<style scoped>
.slide-in-enter-active,
.slide-in-leave-active {
  transition: transform 1s ease-in-out, opacity 1s ease-in-out;
}
.slide-in-enter {
  transform: translateX(100%);
  opacity: 0;
}
.slide-in-enter-to {
  transform: translateX(0);
  opacity: 1;
}

.slide-out-leave-active {
  transition: transform 1s ease-in-out, opacity 1s ease-in-out;
}
.slide-out-leave-to {
  transform: translateX(100%);
  opacity: 0;
}
</style>