<template>
  <div
    :class="[
      classWrapper,
      'py-10 md:py-14 lg:py-[68px] xl:py-[72px] font-proxima',
    ]"
  >
    <div class="container">
      <template v-if="title">
        <p
          class="text-center font-semibold tracking-normal text-[20px] md:text-[24px] lg:text-[28px] leading-[42px]"
        >
          {{ title }}
        </p>
      </template>
      <template v-if="description">
        <p
          class="mt-1 md:mt-2 text-center max-w-[312px] sm:max-w-[400px] lg:max-w-[600px] xl:max-w-[712px] mx-auto text-xs md:text-sm lg:text-base leading-5 md:leading-[165%] tracking-normal"
        >
          {{ description }}
        </p>
      </template>
      <p></p>
      <slot />
    </div>
  </div>
</template>

<script>
export default {
  props: {
    classWrapper: {
      type: String,
      default: 'bg-white',
    },
    title: {
      type: String,
      default: '',
    },
    description: {
      type: String,
      default: '',
    },
  },
};
</script>
