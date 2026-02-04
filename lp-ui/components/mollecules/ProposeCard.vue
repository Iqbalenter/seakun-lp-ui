<template>
  <div class="text-primary">
    <div class="text-center">
      <img
        :src="`${propose.img}`"
        alt="propose your business"
        class="h-[63px] md:h-[70px] lg:h-[82px] mx-auto"
      />
      <div class="mt-[9px] mb-2 md:mb-3 lg:mb-2 md:mt-3">
        <p
          class="font-bold text-[13px] md:text-sm lg:text-base xl:text-lg !leading-[21px] md:leading-6 lg:!leading-7"
        >
          {{ propose.name }}
          <!-- <span> {{ propose.preview }} </span> -->
        </p>
      </div>

      <div>
        <nuxt-link to="/vote">
          <Button
            label="Ajukan Layanan"
            class="w-full !h-7 md:!h-8 lg:!mh-9 !font-bold !text-[13px] md:!text-sm lg:!text-base !rounded-[4.5px] md:!rounded-[5px] lg:!rounded-[6px] !leading-[18px] md:!leading-6 border border-primary"
          />
        </nuxt-link>
      </div>
    </div>
  </div>
</template>

<script>
import Button from '~/components/atoms/Button.vue';
export default {
  components: {
    Button,
  },
  props: {
    propose: {
      type: Object,
      default: {},
    },
  },
};
</script>

<style scoped></style>
