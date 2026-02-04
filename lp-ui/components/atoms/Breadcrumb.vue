<template>
  <div>
    <div class="flex items-center gap-1 text-sm" :class="`${textColor}`">
      <nuxt-link :to="linkHome" class="flex items-center gap-[4.8px] mb-0.5">
        <img
          :src="`/images/about-us/icons/home-${theme}.svg`"
          alt="home"
          class="w-[16px]"
        />
        <img
          :src="`/images/about-us/icons/arrow-${theme}.svg`"
          alt="home"
          class="w-[5px]"
        />
      </nuxt-link>
      <p :class="classText">{{ text }}</p>
      <div class="flex items-center gap-1 text-sm" v-for="sb in sub">
        <img
          :src="`/images/about-us/icons/arrow-${theme}.svg`"
          alt="home"
          class="w-[5px]"
        />
        <p :class="classText">{{ sb }}</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    text: {
      type: String,
      default: '',
    },
    sub: {
      type: Array,
      default: () => [],
    },
    classText: {
      type: String,
      default: '',
    },

    linkHome: {
      type: String,
      default: '/',
    },
    theme: {
      type: String,
      default: 'light',
    },
  },
  computed: {
    textColor() {
      return this.theme == 'dark'
        ? 'text-white'
        : 'light'
        ? 'text-[#6D7588]'
        : 'text-white';
    },
  },
};
</script>

<style scoped></style>
