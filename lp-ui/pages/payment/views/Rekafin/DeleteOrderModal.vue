<template>
  <ModalBase :isShowCloseIcon="false" :isShow="modalConfig.show">
    <div
      class="bg-white px-[13px] md:px-4 lg:px-[42px] py-5 lg:py-6 rounded-xl text-center font-proxima"
    >
      <p class="text-base md:text-lg lg:text-[20px] font-semibold">
        Hapus Pesanan
      </p>
      <p
        class="text-sm md:text-base text-[#536471] mt-2 tracking-normal leading-[22px]"
      >
        Yakin ingin menghapus tambahan langganan Rekafin?
      </p>
      <div
        class="flex gap-4 h-10 lg:h-11 items-stretch mt-6 text-sm md:text-base"
      >
        <Button
          addClass="flex-1 bg-white !text-primary !font-semibold  !border !border-primary"
          @click="$emit('close')"
        >
          Batal
        </Button>
        <Button
          addClass="flex-1 bg-primary text-white !font-semibold  !border !border-primary"
          @click="onConfirm"
        >
          Ya, Hapus
        </Button>
      </div>
    </div>
  </ModalBase>
</template>

<script>
import ModalBase from '~/components/atoms/ModalBase.vue';
import Button from '~/components/atoms/Button.vue';

export default {
  components: {
    ModalBase,
    Button,
  },
  props: {
    modalConfig: {
      type: Object,
      default: () => {},
    },
  },
  methods: {
    onConfirm() {
      this.$emit('delete', this.modalConfig.data);
      this.$emit('close');
    },
  },
};
</script>
