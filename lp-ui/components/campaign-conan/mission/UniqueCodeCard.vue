<template>
  <div
    class="bg-[#0B3A40] py-5 px-7 mt-6 rounded-[6px] md:rounded-xl md:max-w-[576px] mx-auto"
    :class="wrapperClass"
  >
    <p
      :class="titleClass"
      class="text-[#EAFF30] leading-[26px] text-sm md:text-base font-semibold tracking-[0%] max-w-[280px] md:max-w-[300px] md:w-fit mx-auto text-center"
    >
      {{ data?.title }}
    </p>
    <div
      class="max-w-full mt-1 md:max-w-[300px] lg:max-w-[470px] md:w-fit md:min-w-[240px] mx-auto text-center"
      :class="descClass"
    >
      <div
        v-html="parseRichText(data?.description)"
        class="leading-5 text-sm lg:text-base tracking-[0%]"
      />
    </div>
    <div
      :class="codeCardClass"
      class="mt-5 rounded-lg bg-[#081A1C] flex justify-center items-center h-[50px] md:h-[64px] gap-3 max-w-[280px] md:max-w-[300px] md:w-fit md:min-w-[240px] mx-auto text-center"
    >
      <p class="font-semibold text-base md:text-[20px] lg:text-[26px]">
        {{ data?.uniqueCode || '-' }}
      </p>
      <img
        v-if="data?.uniqueCode"
        @click="onClickCopy(data?.uniqueCode)"
        src="/images/campaign/lottery-code/copy.svg"
        alt="copy"
        class="w-[14px] md:w-4 md:h-4 lg:w-6 lg:h-6 h-[14px] cursor-pointer"
      />
    </div>
  </div>
</template>

<script>
import { parseRichText } from '../../../pages/Anniv5eakun/file/utils/wordTranformation';

export default {
  props: {
    data: {
      type: Object,
      default: () => {},
    },
    titleClass: {
      type: String,
      default: '',
    },
    descClass: {
      type: String,
      default: '',
    },
    codeCardClass: {
      type: String,
      default: '',
    },
    wrapperClass: {
      type: String,
      default: '',
    },
  },

  methods: {
    parseRichText,
    onClickCopy(value) {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(value).then(
          () => {
            this.$alert.show({
              status: 'success',
              message: `Kode undian berhasil disalin`,
            });
          },
          (err) => console.log(err)
        );
      } else {
        this.fallbackCopyText(name, value);
      }
    },
  },
};
</script>
