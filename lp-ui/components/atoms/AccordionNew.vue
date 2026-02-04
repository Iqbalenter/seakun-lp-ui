<template>
  <div class="bg-[#EBF9FC] rounded-[10px]" ref="accordionNew">
    <header
      class="flex items-center gap-3 justify-between cursor-pointer px-4 pt-3"
      :class="{ 'pb-3': !isOpen }"
      @click="isOpen = !isOpen"
    >
      <p
        class="text-sm md:text-base lg:text-base font-semibold tracking-[0%] leading-[165%]"
      >
        {{ question }}
      </p>
      <transition name="fade" mode="out-in">
        <IconPlus v-if="!isOpen" key="plus" />
        <IconMinus v-else key="minus" />
      </transition>
    </header>
    <div
      :class="[isOpen ? 'h-fit pt-2 pb-3' : 'h-0']"
      class="ease-linear transition-all overflow-hidden px-4"
    >
      <p class="text-xs md:text-sm lg:text-base tracking-[0%] leading-[165%]">
        {{ answer }}
      </p>
    </div>
  </div>
</template>

<script>
import IconPlus from '../icons/Plus.vue';
import IconMinus from '../icons/Minus.vue';

export default {
  components: { IconPlus, IconMinus },
  props: {
    question: String,
    answer: String,
  },
  data() {
    return {
      isOpen: false,
    };
  },
  mounted() {
    document.addEventListener('click', this.handleClickOutside);
  },
  beforeDestroy() {
    document.removeEventListener('click', this.handleClickOutside);
  },
  methods: {
    handleClickOutside(e) {
      const el = this.$refs.accordionNew;
      if (el && !el.contains(e.target)) {
        this.isOpen = false;
      }
    },
  },
};
</script>
<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter,
.fade-leave-to {
  opacity: 0;
}
</style>
