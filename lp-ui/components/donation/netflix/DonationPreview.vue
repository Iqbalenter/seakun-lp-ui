<template>
  <div
    class="fixed top-0 bottom-0 left-0 right-0 bg-black/40 z-50 px-4 sm:px-0"
  >
    <div
      class="bg-white w-full max-w-[450px] mx-auto mt-[220px] lg:mt-[240px] p-4 text-main rounded-lg relative preview-donation"
      v-if="data"
    >
      <img
        src="/images/donation/icons/close.svg"
        alt="close-btn"
        class="w-6 absolute -top-2 -right-2"
        @click="$emit('onClose')"
      />
      <div class="flex items-center justify-between">
        <section>
          <p class="text-base font-medium capitalize">{{ data.name }}</p>
          <p class="mt-2 text-primary text-2xl font-bold leading-[28px]">
            {{ currencyFormat(data.nominal) }}
          </p>
        </section>
        <img src="/images/donation/quotes.svg" alt="quotes" class="w-[22px]" />
      </div>
      <div class="max-h-[300px] overflow-scroll">
        <p class="text-sm mt-4">{{ data.message }}</p>
      </div>
      <p class="text-xs lg:text-sm text-[#66738F] mt-2 md:mt-3">
        {{ formatDate }}
      </p>
    </div>
  </div>
</template>

<script>
import { currencyFormat } from '~/helpers/word-transformation.js';
import moment from 'moment';
import 'moment/locale/id';
export default {
  data() {
    return {
      moment,
    };
  },
  props: {
    data: {
      type: Object,
      default: () => {},
    },
  },
  computed: {
    formatDate() {
      const { createdAt, modifiedAt } = this.data;

      return modifiedAt
        ? moment.unix(modifiedAt).format('ll')
        : moment.unix(createdAt).format('ll');
    },
  },
  mounted() {
    document.addEventListener('click', this.clickOutSide);
  },
  beforeDestroy() {
    document.removeEventListener('click', this.clickOutSide);
  },
  methods: {
    currencyFormat,
    clickOutSide(event) {
      const preview = this.$el.querySelector('.preview-donation');

      if (preview && !preview.contains(event.target)) {
        this.$emit('onClose');
      }
    },
  },
};
</script>