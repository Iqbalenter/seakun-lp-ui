<template>
  <div
    id="testimonies-section"
    class="pt-9 md:pt-12 lg:pt-[72px] pb-[52px] lg:pb-[72px] bg__testimonies"
  >
    <div class="container">
      <header class="md:flex md:justify-between items-center">
        <div>
          <p
            class="text-center md:text-left font-semibold tracking-normal text-[20px] md:text-[24px] lg:text-[28px] leading-[32px] lg:leading-[42px]"
          >
            Testimonial
          </p>
          <p
            class="mt-1 text-xs md:text-sm lg:text-base leading-5 md:leading-[165%] tracking-normal text-center md:text-left"
          >
            Berikut ini kata mereka yang sudah menggunakan Rekafin.
          </p>
        </div>
        <div class="items-center gap-3 lg:gap-4 hidden md:flex">
          <ButtonChevron
            mode="left"
            :class="{ 'opacity-50': !isEndScroll }"
            class="xl:opacity-50"
            @click-chevron="onScrollTestimony('left')"
          />
          <ButtonChevron
            mode="right"
            :class="{ 'opacity-50': isEndScroll }"
            class="xl:opacity-50"
            @click-chevron="onScrollTestimony('right')"
          />
        </div>
      </header>
      <div
        class="flex overflow-scroll gap-4 md:gap-6 hide-scrollbar mt-8 md:mt-11 lg:mt-[60px] scroll-smooth"
        id="testimonies-container"
      >
        <img
          v-for="item in 4"
          :key="item"
          :src="`/images/rekafin/testimonies/${item}.webp`"
          :alt="`testimony-${item}`"
          loading="lazy"
          class="w-[180px] md:w-[220px] lg:w-[260px]"
        />
      </div>
    </div>
  </div>
</template>

<script>
import ButtonChevron from '~/components/atoms/ButtonChevron.vue';
export default {
  components: {
    ButtonChevron,
  },
  data() {
    return {
      testimoniesScrollPosition: 0,
      isEndScroll: false,
    };
  },
  mounted() {
    window.addEventListener('scroll', this.scrollEventForTestimonies);
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.scrollEventForTestimonies);
  },
  methods: {
    onScrollTestimony(direction) {
      const testimoniesContainer = document.getElementById(
        'testimonies-container'
      );
      if (direction === 'right') {
        testimoniesContainer.scrollLeft += 600;
      } else {
        testimoniesContainer.scrollLeft -= 600;
      }
    },
    scrollEventForTestimonies() {
      const testimoniesContainer = document.getElementById(
        'testimonies-container'
      );
      if (testimoniesContainer) {
        testimoniesContainer.addEventListener('scroll', () => {
          const tweetMaxScrollWidth =
            testimoniesContainer.scrollWidth - testimoniesContainer.clientWidth;
          this.testimoniesScrollPosition = testimoniesContainer.scrollLeft;
          if (this.testimoniesScrollPosition >= tweetMaxScrollWidth) {
            this.isEndScroll = true;
          } else {
            this.isEndScroll = false;
          }
        });
      }
    },
  },
};
</script>
<style scoped>
.bg__testimonies {
  background-color: #ebf9fc;
}
</style>
