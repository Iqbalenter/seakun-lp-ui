<template>
  <ModalBase :is-show="isShow" @onClose="$emit('onClose')" :share="true">
    <div class="bg-white rounded-[12px] p-[16px] md:p-[20px] max-w-[496px]">
      <div class="font-bold text-[16px] leading-7 mb-2">
        Syarat & Ketentuan {{ isHost ? 'User Host' : 'User Reguler' }}
      </div>
      <div
        v-for="(i, id) in info"
        :key="id"
        class="flex gap-[8px] lg:gap-[12px] items-start relative z-30 mb-2 md:mb-3"
      >
        <div
          class="w-[18px] lg:w-[24px] h-[18px] lg:h-[24px] rounded-full bg-[#00BA88] text-white flex justify-center items-center text-[11px] lg:text-[14px] mt-1 lg:mt-1"
        >
          {{ id + 1 }}
        </div>
        <p
          class="text-[12px] lg:text-[14px] max-w-[90%] leading-[20px] md:leading-[22px] mt-[2px] lg:mt-[5px]"
        >
          {{ i }}
        </p>
      </div>
      <Button
        label="Mengerti"
        add-class="w-full  mt-4  md:mt-5 text-xs md:text-sm lg:text-base text-white bg-primary py-[10px] text-center font-bold"
        :is-loading="isLoading"
        @click="onClickOrder"
      />
    </div>
  </ModalBase>
</template>

<script>
import ModalBase from '~/components/atoms/ModalBase.vue';
import Button from '~/components/atoms/Button';
export default {
  components: {
    ModalBase,
    Button,
  },
  props: {
    isLoading: {
      type: Boolean,
      default: false,
    },
    isShow: {
      type: Boolean,
      default: false,
    },
    info: {
      type: Array,
      default: () => [],
    },
    isHost: {
      type: Boolean,
      default: false,
    },
  },

  methods: {
    onClickOrder() {
      this.$emit('onOrder');
      this.$emit('onClose');
    },
  },
};
</script>

<style></style>
