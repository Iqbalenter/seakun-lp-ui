<template>
  <BaseSection
    title="Apa itu Rekafin?"
    id="intro-section"
    description="Rekafin adalah produk original Seakun yang merupakan sebuah tool pencatatan keuangan berbasis AI yang memanfaatkan aplikasi Whatsapp sebagai wadah input pencatatannya."
  >
    <div
      class="mt-6 md:mt-9 lg:mt-11 xl:mt-12 flex justify-between items-center"
    >
      <img
        src="/images/rekafin/intro/mobile.webp"
        alt="dashboard"
        class="w-[184px] sm:hidden absolute left-0"
      />
      <img
        src="/images/rekafin/intro/desktop-new.webp"
        alt="dashboard"
        class="w-[184px] hidden sm:block sm:w-[430px] lg:w-[700px] xl:w-[800px]"
      />
      <div class="flex justify-end items-center w-full md:w-fit relative">
        <video
          ref="videoRekafin"
          src="/video/rekafin-mockup.webm"
          autoplay
          loop
          muted
          playsinline
          preload="none"
          class="h-[356px] lg:h-[515px]"
        />
        <div
          class="absolute top-0 left-0 bottom-0 right-0"
          @click="toggleVideo"
        />
      </div>
    </div>
  </BaseSection>
</template>

<script>
import BaseSection from './BaseSection.vue';
export default {
  components: {
    BaseSection,
  },
  data() {
    return {
      isPlaying: false,
    };
  },
  mounted() {
    const video = this.$refs.videoRekafin;
    if (video) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              video.play();
              this.isPlaying = true;
            } else {
              video.pause();
              this.isPlaying = false;
            }
          });
        },
        { threshold: 0.25 }
      );

      observer.observe(video);
    }
  },
  methods: {
    toggleVideo() {
      const video = this.$refs.videoRekafin;
      if (!video) return;

      if (video.paused) {
        video.play();
        this.isPlaying = true;
      } else {
        video.pause();
        this.isPlaying = false;
      }
    },
  },
};
</script>
