<template>
  <ModalBase
    :is-show="data.show"
    :isShowCloseIcon="false"
    :showShadow="false"
    @onClose="onClose"
  >
    <div class="relative p-8">
      <div
        role="button"
        @click="onClose"
        class="absolute top-1 lg:top-7 right-7 lg:right-0"
      >
        <img
          src="/images/flash-sale/close-icon.png"
          alt="close"
          class="w-6 h-6 lg:w-8 lg:h-8"
        />
      </div>
      <img
        :src="data?.bannerData?.desktopImage"
        alt="flash-sale"
        class="w-[300px] lg:w-[500px] xl:w-[500px] cursor-pointer"
        @click="goTo()"
      />
    </div>
  </ModalBase>
</template>

<script>
import ModalBase from '~/components/atoms/ModalBase.vue';
export default {
  components: {
    ModalBase,
  },
  props: {
    data: {
      type: Object,
      default: () => ({
        show: false,
        bannerData: {},
      }),
    },
  },
  methods: {
    onClose() {
      const id = this.data?.bannerData?.flashSaleUid;
      localStorage.setItem('flashSalePopupId', id);
      this.$emit('click-close');
    },
    goTo() {
      const internalUrl = this?.data?.bannerData?.internalUrl;
      if (!internalUrl) return;

      if (internalUrl.startsWith('#')) {
        const el = document.querySelector(internalUrl);
        if (el) {
          el.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
          setTimeout(() => {
            this.onClose();
          }, 500);
        }
        return;
      }

      this.$router.push(internalUrl);
    },
  },
};
</script>

<style></style>
