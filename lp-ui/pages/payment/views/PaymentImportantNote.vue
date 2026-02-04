<template>
  <div :class="`bg-orange-100 rounded-xl p-3`" class="font-config">
    <div class="flex justify-center gap-3 items-start">
      <IconAlert color="black" class="mt-1" />

      <div
        class="inline tn:text-xs lg:text-sm leading-5 lg:leading-6 text-[#2d2d2d]"
      >
        <p
          v-html="provider.message"
          class="inline tn:text-xs lg:text-sm leading-5 lg:leading-6 text-[#2d2d2d]"
        />

        <span
          role="button"
          class="font-bold text-[#249CD9] underline"
          @click="$emit('click', provider)"
          >Klik di sini</span
        >
        untuk melihat skema harga yang baru.
      </div>
    </div>
  </div>
</template>

<script>
import IconAlert from '~/components/icons/Alert.vue';
export default {
  components: {
    IconAlert,
  },
  props: {
    provider: {
      type: Object,
      default: () => ({}),
    },
  },
};
</script>

<style>
.font-config {
  font-family: 'Config Rounded' !important;
}
.alert-card {
  background-color: #fff8ec;
}
.alert-text {
  color: #b7413d;
}
</style>
