<template>
  <div
    class="h-[54px] px-5 py-3 rounded-lg flex space-x-2 items-center justify-center pill--shadow"
    :classs="backgroundStyle"
    @click="selectProvider(provider)"
  >
    <img
      class="h-8"
      :src="`/images/icons/${provider.slug}.svg`"
      alt="logo provider"
    />
    <p
      class="text-base font-medium text-main"
      v-if="
        !isLoading &&
        dataGroup &&
        dataGroup.length > 0 &&
        provider.slug === dataGroup[0].providerSlug
      "
    >
      {{ provider.name }}
      <span class="text-sm font-light font-main"
        >({{ dataGroup[0].group }} grup)</span
      >
    </p>
  </div>
</template>

<script>
export default {
  name: 'ProviderPill',
  props: {
    provider: {
      type: Object,
      default: {},
    },
    dataGroup: {
      type: Array,
      default: [],
    },
    isLoading: {
      type: Boolean,
      default: false,
    },
    isDarkMode: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    backgroundStyle() {
      const { isDarkMode } = this;
      if (isDarkMode) {
        return 'bg-[#ffff]';
      }
      return 'bg-[#ffff]';
    },
  },
  methods: {
    selectProvider(provider) {
      this.$emit('selectProvider', provider);
    },
  },
};
</script>

<style scoped>
.pill--shadow {
  box-shadow: 2px 0px 15px rgba(45, 45, 45, 0.12);
}
</style>
