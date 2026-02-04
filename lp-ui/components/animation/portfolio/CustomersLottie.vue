<template>
  <div>
    <section
      class="absolute -top-[200px] right-[12%] z-10"
      ref="animationSection"
    >
      <iframe
        v-if="isShow"
        ref="iframe"
        src="/dot-lottie/portfolio/1.html"
        class="w-[1120px] h-[1180px]"
        frameborder="0"
      ></iframe>
    </section>
  </div>
</template>

<script>
export default {
  data() {
    return {
      isShow: false,
    };
  },
  mounted() {
    const options = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        console.log(
          `isIntersecting: ${entry.isIntersecting}, isShow: ${this.isShow}`
        );
        if (entry.isIntersecting && !this.isShow) {
          this.isShow = true; // Tampilkan iframe jika section terlihat
        } else if (!entry.isIntersecting && this.isShow) {
          this.isShow = false; // Sembunyikan iframe jika section tidak terlihat
        }
      });
    }, options);

    observer.observe(this.$refs.animationSection);
  },
};
</script>
