<template>
  <div>
    <div
      v-if="isShow"
      tabindex="0"
      class="z-50 left-0 top-0 bottom-0 right-0 w-full h-full fixed"
    >
      <div class="w-full  flex justify-center items-center h-full">
        <div
          class="z-50 relative max-w-[90%] min-w-[20rem]  modal-popup  "
          :class="`${showShadow ? 'shadow-lg' : ''}`"
        >
          <div
            class="h-[28px] w-[28px] absolute flex items-center justify-center rounded-full  z-50"
            :class="share? '!right-[12px] !top-[12px]' : '-right-[10px] -top-[10px]  bg-black/60'"
            role="button"
            @click="onClose"
          >
            <img class="" :src="share?'/images/icon/ic_round-close.svg':'/images/icons/atoms/close.svg'" alt="close" />
          </div>
          <div
            class="scroll-bar tn:py-0 overflow-y-auto overflow-x-visible overscroll-y-auto"
          >
            <slot />
          </div>
        </div>
      </div>
      <div
        class="z-40 overflow-auto left-0 top-0 bottom-0 right-0 w-full h-full fixed bg-black opacity-50"
        @click="onClose"
      ></div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ModalSecondary',
  props: {
    isShow: {
      type: Boolean,
      default: false,
    },
    size: {
      type: String,
      default: null,
    },
    isLoading: {
      type: Boolean,
      default: false,
    },
    share: {
      type: Boolean,
      default: false,
    },
    showShadow: {
      type: Boolean,
      default: true,
    },
  },
  methods: {
    onClose() {
      if (!this.isLoading) this.$emit('onClose');
    },
  },
};
</script>

<style>
.modal-popup overflow-visible {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.scroll-bar-hidden::-webkit-scrollbar {
  display: none;
}
.scroll-bar-hidden {
  -ms-overflow-style: none; /* IE and Edge */
  scrollbar-width: none; /* Firefox */
}
.scroll-bar::-webkit-scrollbar {
  width: 5px;
}
.scroll-bar::-webkit-scrollbar-thumb {
  background: #86d0c1;
  border-radius: 2px;
  margin-right: 5px;
}
.scroll-bar {
  scrollbar-width: thin !important; /* Firefox */
  scrollbar-color: #86d0c1 #fff !important; /* Firefox */
  border-radius: 2px;
}
</style>