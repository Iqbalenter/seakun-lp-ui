<template>
  <ModalBase :is-show="showModal" @onClose="onClose" :isShowCloseIcon="false">
    <div class="bg-white relative px-[15px] lg:px-6 py-5 lg:py-6 rounded-lg">
      <IClose
        class="absolute top-[10px] lg:top-3 right-[10px]"
        @click="onClose"
      />
      <img
        src="/images/illustration/capcut-select-device.webp"
        alt="select-device"
        class="w-[190px] lg:w-[227px] mx-auto"
      />
      <p
        class="font-semibold text-sm md:text-base mt-5 lg:mt-6 tracking-[0%] leading-[100%]"
      >
        Pilih device yang digunakan untuk login Capcut
      </p>
      <section class="mt-2">
        <Radio
          label="Aplikasi Desktop (Laptop / PC)"
          v-model="device"
          value="desktop"
        />
        <Radio label="Aplikasi Handphone" v-model="device" value="mobile" />
      </section>
      <Button
        label="Pesan Sekarang"
        variant="primary"
        class="mt-4 lg:mt-6 h-[42px] lg:h-12 !text-sm lg:!text-base !font-semibold w-full"
        @click="onClickOrder"
        :is-loading="loading"
      />
    </div>
  </ModalBase>
</template>

<script>
import ModalBase from '~/components/atoms/ModalBase.vue';
import Button from '~/components/atoms/Button.vue';
import Radio from '~/components/atoms/Radio.vue';
import IClose from '~/components/icons/Close.vue';
export default {
  components: {
    ModalBase,
    Button,
    Radio,
    IClose,
  },
  props: {
    showModal: { type: Boolean, default: false },
    loading: { type: Boolean, default: false },
  },
  data() {
    return {
      device: 'mobile',
    };
  },
  methods: {
    onClose() {
      this.$emit('onClose');
    },
    onClickOrder() {
      this.$emit('click-order', { profileDevice: this.device });
      this.onClose();
    },
  },
};
</script>
