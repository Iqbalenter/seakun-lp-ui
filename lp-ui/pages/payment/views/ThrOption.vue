<template>
  <div class="w-full text-black">
    <div
      class="rounded-lg bg-gradient-to-r from-[#C8FFFA] via-[#ECFFF1] to-[#DDFFC0]"
    >
      <div
        class="bg-cover border border-[#D8F1EB] rounded-lg px-3 md:px-4 py-[12px] md:py-[24px] lg:py-4 relative"
        :class="{
          'border !border-[#2DC909]': showBorder,
        }"
        style="background-image: url('/images/seakun-tip/background-tip.webp')"
      >
        <div class="flex gap-3 items-center">
          <CheckboxVue
            @getval="handleCheckisAllowThr"
            :is-cheked="isAllowThr"
            :add-class="'!w-[15px] !h-[15px] md:w-[18px] md:h-[18px]'"
          />
          <div class="flex items-center gap-[2px] md:gap-1">
            <h2
              class="text-sm md:text-base lg:text-[18px] xl:text-[20px] leading-[14px] md:leading-[24px] font-semibold"
            >
              Kirim TIP untuk tim Seakun
            </h2>
            <OutlineInfo
              class="cursor-pointer w-[14px]"
              @click="isShowTHRInfo = !isShowTHRInfo"
            />
          </div>
        </div>

        <div
          class="mt-3 md:mt-3 grid grid-cols-3 md:grid-cols-4 lg:grid-cols-3 gap-3 md:gap-4 lg:gap-3"
          v-if="isShowNominal"
        >
          <div
            v-for="(thr, id) in thrList"
            :key="id"
            @click="selectThr(thr)"
            class="rounded-[5px] md:rounded-[8px] w-full h-[34px] flex justify-center items-center border px-[8px] py-[9px] md:py-3 md:px-[18px] relative z-0 bg-[#FAFBFB] cursor-pointer text-[#2D2D2DCC] text-xs md:text-sm whitespace-nowrap overflow-hidden"
            :class="`${
              thr == selectedThr
                ? 'border-primary border-2 '
                : 'border-[#84869826]'
            }`"
          >
            {{ currencyFormat(thr) }}
          </div>
        </div>
      </div>
    </div>
    <div
      class="mt-3 md:mt-3 text-[12px] md:text-[16px] leading-[14px] md:leading-[19px] font-medium text-[#2AA50D] italic"
      v-if="!validateSelectedThr && selectedThr == 0 && isAllowThr"
    >
      Pilih nominal jika ingin kirim TIP ke Tim Seakun
    </div>
    <THRInfoPopup
      :is-show="isShowTHRInfo"
      @onClose="isShowTHRInfo = !isShowTHRInfo"
    />
  </div>
</template>

<script>
import Info from '~/components/icons/Info.vue';
import CheckboxVue from '../../../components/atoms/Checkbox.vue';
import { currencyFormat } from '~/helpers/word-transformation.js';
import Thr from '~/assets/images/icon/thr.svg?inline';
import OutlineInfo from '~/assets/images/icon/outline-info.svg?inline';
import THRInfoPopup from './THRInfoPopup.vue';

export default {
  components: {
    Info,
    CheckboxVue,
    Thr,
    OutlineInfo,
    THRInfoPopup,
  },
  props: {
    selectedThr: {
      type: Number,
      default: 0,
    },
    thrList: {
      type: Array,
      default: () => [],
    },
    isAllowThr: {
      type: Boolean,
      default: true,
    },
    validateSelectedThr: {
      type: Boolean,
      default: true,
    },
    isShowNominal: {
      type: Boolean,
      default: true,
    },
    showBorder: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      isShowTHRInfo: false,
    };
  },
  methods: {
    currencyFormat,
    handleCheckisAllowThr(val) {
      this.$emit('onAllowThr', val);
    },
    selectThr(thr) {
      this.$emit('selectThr', thr);
    },
  },
};
</script>

<style></style>
