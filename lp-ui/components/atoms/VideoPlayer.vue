<template>
  <div class="w-full mx-auto rounded-lg overflow-hidden">
    <div class="relative w-full rounded-lg overflow-hidden">
      <video
        ref="video"
        :src="videoSrc"
        playsinline
        preload="metadata"
        :muted="muted"
        :autoplay="autoplay"
        controls
        @play="onPlay"
        @pause="onPause"
        class="w-full h-auto object-cover rounded-lg"
      ></video>

      <button
        v-if="!isPlaying && showButton"
        @click.stop="play"
        class="absolute inset-0 flex items-center justify-center w-20 h-20 rounded-full bg-black bg-opacity-40 hover:bg-opacity-50 transition"
      >
        <svg
          class="w-10 h-10 text-white"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M8 5v14l11-7z" />
        </svg>
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'VideoPlayer',
  props: {
    videoSrc: { type: String, required: true },
    autoplay: { type: Boolean, default: false },
    muted: { type: Boolean, default: false },
    showButton: { type: Boolean, default: false },
  },
  data() {
    return { isPlaying: false };
  },
  methods: {
    play() {
      const v = this.$refs.video;
      if (v) v.play().catch(() => {});
    },
    onPlay() {
      this.isPlaying = true;
    },
    onPause() {
      this.isPlaying = false;
    },
  },
};
</script>

<style scoped>
button:hover svg {
  transform: scale(1.03);
}
</style>
