<template>
  <div
    class="accordion--shadow px-4 py-3 rounded-lg transition-all ease-in-out relative"
    :class="[
      data.isShow ? 'text-primary' : textStyle,
      theme == 'dark' ? 'bg-[#0E1F41] lg:bg-[#203F7D]' : 'bg-white',
    ]"
    ref="accordion"
  >
    <header
      class="cursor-pointer flex items-center justify-between min-h-[34px]"
      @click="toggleAccordion"
    >
      <p class="text-sm font-semibold leading-[120%]">{{ data.question }}</p>
      <img
        src="/images/icons/atoms/chevron-qna.svg"
        alt="chevron"
        class="w-4 h-4 cursor-pointer transition-all ease-in-out"
        :class="data.isShow ? 'rotate-90' : 'rotate-0'"
      />
    </header>
    <div
      class="overflow-hidden transition-all ease-in-out text-sm font-medium leading-6 relative"
      :class="[data.isShow ? 'h-max pt-4' : 'h-0', textStyle]"
    >
      <div v-if="data.list" class="pl-4">
        <ul class="list-decimal">
          <li
            class="text-sm font-medium leading-6"
            v-for="(list, id) in data.answer"
            :key="id"
          >
            {{ list }}
          </li>
        </ul>
      </div>
      <div v-else>
        <p class="text-sm !font-medium !leading-6" v-html="data.answer" />
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    data: {
      type: Object,
      default: () => ({ isShow: false }),
    },
    theme: {
      type: String,
      default: 'light',
    },
  },
  computed: {
    textStyle() {
      return this.theme == 'dark' ? 'text-white' : 'text-main';
    },
  },
  methods: {
    toggleAccordion() {
      this.data.isShow = !this.data.isShow;
    },
    closePreviewClickOutside(event) {
      const preview = this.$refs.accordion;

      if (preview && !preview.contains(event.target)) {
        this.data.isShow = false;
      }
    },
  },
  mounted() {
    document.addEventListener('click', this.closePreviewClickOutside);
  },
  beforeDestroy() {
    document.removeEventListener('click', this.closePreviewClickOutside);
  },
};
</script>

<style>
.accordion--shadow {
  box-shadow: 2px 0px 10px rgba(0, 0, 0, 0.1);
}
</style>
