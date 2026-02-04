<template>
  <div
    class="bg-[#081A1C] px-[14px] lg:px-[35px] xl:px-[49px] pb-5 lg:pb-6 xl:pb-7 pt-[50px] lg:pt-[65px] rounded-[16px] lg:rounded-[20px] relative text-white text-sm lg:text-base leading-5 lg:leading-[22px] lg:max-w-[600px] xl:max-w-[860px] mx-auto"
  >
    <!-- bg in dekstop -->
    <div
      class="hidden lg:block absolute lg:w-[700px] xl:w-[975px] bg-[#0A6969] rounded-[20px] right-1/2 translate-x-1/2 rotate-[-3deg] -top-2 -bottom-16 -z-10"
    />
    <!-- image accessories-->
    <img
      src="/images/campaign/mission/glasses.webp"
      alt="glasess"
      class="absolute hidden lg:block lg:w-[150px] xl:w-[200px] lg:-bottom-[90px] lg:-left-[141px] xl:-bottom-[144px] xl:-left-[191px]"
      loading="lazy"
    />
    <img
      src="/images/campaign/mission/pencil.webp"
      alt="glasess"
      class="absolute hidden lg:block lg:w-[52px] xl:w-[62px] lg:top-[40px] lg:-left-[75px] xl:top-[60px] xl:-left-[85px]"
      loading="lazy"
    />
    <img
      src="/images/campaign/mission/detective-badge.webp"
      alt="glasess"
      class="absolute hidden lg:block lg:w-[78px] xl:w-[98px] bottom-[25%] lg:-right-[100px] xl:-right-[128px]"
      loading="lazy"
    />
    <img
      src="/images/campaign/mission/magnifying-glass.webp"
      alt="glasess"
      class="absolute hidden lg:block lg:w-[200px] xl:w-[250px] top-[10%] lg:-right-[158px] xl:-right-[188px]"
      loading="lazy"
    />
    <!-- image accessories -->
    <img
      src="/images/campaign/mission/paper-clip-mobile.webp"
      alt="paper-clip"
      class="absolute w-[120px] md:w-[150px] lg:w-[200px] xl:w-[224px] -top-10 md:-top-[55px] lg:-top-[75px] xl:-top-[90px] right-1/2 translate-x-1/2"
      loading="lazy"
    />
    <slot />
  </div>
</template>

<script>
export default {};
</script>
