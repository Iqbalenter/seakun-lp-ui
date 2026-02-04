<template>
  <div
    class="fixed top-[72px] md:right-10 lg:right-20 xl:right-[138px] right-5 text-main"
  >
    <div class="space-y-2">
      <Toast v-if="currentData" :data="currentData" />
    </div>
  </div>
</template>

<script>
import Toast from './ToastDonation.vue';

export default {
  components: {
    Toast,
  },
  props: {
    data: {
      type: Array,
      required: true,
      default: () => [],
    },
  },
  data() {
    return {
      currentData: null,
      intervalId: null,
      currentIndex: 0,
    };
  },
  watch: {
    data: {
      handler() {
        this.startToastCycle();
      },
    },
  },
  methods: {
    startToastCycle() {
      this.currentIndex = 0;
      this.currentData = this.data[this.currentIndex];

      if (this.intervalId) {
        clearInterval(this.intervalId);
      }

      this.intervalId = setInterval(() => {
        this.currentData = this.data[this.currentIndex];
        this.currentIndex += 1;

        if (this.currentIndex >= this.data.length) {
          clearInterval(this.intervalId);
          this.intervalId = null;
          this.currentData = null;
        }
      }, 5000);
    },
  },
  beforeDestroy() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  },
};
</script>