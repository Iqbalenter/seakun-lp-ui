<template>
  <div ref="portalRoot">
    <!-- Background Overlay -->
    <transition name="fade">
      <div
        v-if="isShow"
        class="z-50 fixed inset-0 w-full h-full bg-black opacity-50"
        @click="onClose"
      ></div>
    </transition>

    <!-- Modal Container -->
    <transition name="scale-fade">
      <div
        v-if="isShow"
        tabindex="0"
        class="z-50 fixed inset-0 w-full h-full flex justify-center items-start"
      >
        <div
          class="relative z-50 max-w-[90%] min-w-[20rem]"
          :class="[
            showShadow ? 'shadow-lg' : '',
            share ? 'top-[132px] md:top-[100px]' : 'modal-popup',
          ]"
        >
          <!-- Close Icon -->
          <div
            v-if="isShowCloseIcon"
            class="h-[28px] w-[28px] absolute flex items-center justify-center rounded-full z-50"
            :class="
              share
                ? '!right-[12px] !top-[12px]'
                : '-right-[10px] -top-[10px] bg-black/60'
            "
            role="button"
            @click="onClose"
          >
            <img
              :src="
                share
                  ? '/images/icon/ic_round-close.svg'
                  : '/images/icons/atoms/close.svg'
              "
              alt="close"
            />
          </div>

          <!-- Slot Content -->
          <div
            class="scroll-bar tn:py-0 overflow-y-auto overflow-x-visible overscroll-y-auto"
          >
            <slot />
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>


<script>
export default {
  name: 'ModalSecondary',
  props: {
    isShow: { type: Boolean, default: false },
    size: { type: String, default: null },
    isLoading: { type: Boolean, default: false },
    share: { type: Boolean, default: false },
    showShadow: { type: Boolean, default: true },
    isShowCloseIcon: { type: Boolean, default: true },
  },

  data() {
    return {
      originalParent: null,
      placeholder: null,
    };
  },

  watch: {
    isShow(val) {
      if (val) {
        this.mountToBody();
      } else {
        this.restore();
      }
    },
  },

  mounted() {
    this.originalParent = this.$el.parentNode;
    this.placeholder = document.createComment('modal-portal');

    if (this.isShow) {
      this.mountToBody();
    }
  },

  beforeDestroy() {
    this.restore();
  },

  methods: {
    mountToBody() {
      if (!this.$el || this.$el.parentNode === document.body) return;

      this.originalParent.insertBefore(this.placeholder, this.$el);
      document.body.appendChild(this.$el);
    },

    restore() {
      if (
        !this.placeholder ||
        !this.originalParent ||
        this.$el.parentNode !== document.body
      )
        return;

      this.originalParent.insertBefore(this.$el, this.placeholder);
      this.placeholder.remove();
      this.placeholder = document.createComment('modal-portal');
    },

    onClose() {
      if (!this.isLoading) this.$emit('onClose');
    },
  },
};
</script>

<style>
/* Fade animation for overlay */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}
.fade-enter,
.fade-leave-to {
  opacity: 0;
}

/* Scale + fade animation for modal */
.scale-fade-enter-active {
  transition: all 0.3s ease;
}
.scale-fade-leave-active {
  transition: all 0.2s ease;
}
.scale-fade-enter {
  opacity: 0;
  transform: scale(0.9);
}
.scale-fade-leave-to {
  opacity: 0;
  transform: scale(0.9);
}

/* Scrollbar styles */
.scroll-bar-hidden::-webkit-scrollbar {
  display: none;
}
.scroll-bar-hidden {
  -ms-overflow-style: none;
  scrollbar-width: none;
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
  scrollbar-width: thin !important;
  scrollbar-color: #86d0c1 #fff !important;
  border-radius: 2px;
}
</style>
