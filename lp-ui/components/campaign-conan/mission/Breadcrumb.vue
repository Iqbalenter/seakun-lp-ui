<template>
  <div class="flex items-center gap-2">
    <nuxt-link to="/Anniv5eakun">
      <img
        src="/images/campaign/mission/home.svg"
        alt="home"
        class="w-[14px]"
      />
    </nuxt-link>
    <img src="/images/campaign/mission/chevron.svg" alt="home" class="w-2" />
    <p class="text-sm text-white">{{ page }}</p>
  </div>
</template>

<script>
export default {
  props: {
    page: {
      type: String,
      default: '',
    },
  },
};
</script>
