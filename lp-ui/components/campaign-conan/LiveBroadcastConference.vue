<template>
  <div
    class="bg__image text-white pt-[52px] md:pt-[70px] lg:pt-[100px] lg:pb-[93px] relative"
    id="detective-conference"
  >
    <div class="container-sekurban-new">
      <header class="text-center lg:text-left">
        <p
          class="font-semibold text-[20px] md:text-[24px] lg:text-[28px] leading-7 md:leading-9 lg:leading-10 xl:leading-[44px]"
        >
          Konferensi Detektif Nasional
        </p>
        <p
          class="text-sm md:text-base lg:text-lg xl:text-[20px] leading-6 mt-1"
        >
          Acara puncak perayaan Seakun Anniversary 5, dimana kita akan
          <br class="hidden lg:block" />
          mengungkap siapa <br class="hidden md:block lg:hidden" />
          detektif terbaik yang berhasil menemukan Minsea.
        </p>
      </header>
      <div
        class="text-sm md:text-base lg:text-[20px] xl:text-[22px] font-semibold mt-6 lg:mt-8 w-fit mx-auto lg:mx-0 space-y-3 md:space-y-4 lg:space-y-5"
      >
        <section class="flex items-center gap-2 md:gap-3 lg:gap-4">
          <img
            src="/images/campaign/live-conference/tiktok.svg"
            alt="tiktok"
            class="w-5 h-5 md:w-6 md:h-6 lg:w-7 lg:h-7"
          />
          <p>LIVE TIKTOK:</p>
          <a
            :href="tiktokLink"
            target="_blank"
            rel="noopener noreferrer"
            class="text-[#07E7F7]"
          >
            @seakun.id
          </a>
        </section>
        <section class="flex items-center gap-2">
          <img
            src="/images/campaign/live-conference/date.svg"
            alt="date"
            class="w-5 h-5 md:w-6 md:h-6 lg:w-7 lg:h-7"
          />
          <p>Jumat, 12 September 2025</p>
        </section>
        <section class="flex items-center gap-2">
          <img
            src="/images/campaign/live-conference/alarm.svg"
            alt="alarm"
            class="w-5 h-5 md:w-6 md:h-6 lg:w-7 lg:h-7"
          />
          <p>13.30 - 15.30 WIB</p>
        </section>
      </div>
      <!-- Count Down -->
      <div class="flex justify-center lg:justify-start gap-3 mt-6 lg:mt-8">
        <div
          v-for="(item, index) in countdown"
          :key="index"
          class="bg-primary flex flex-col justify-center items-center rounded-lg text-center text-white w-[61px] h-[54px] lg:h-[69px]"
        >
          <div class="text-[20px] lg:text-[22px] font-bold leading-[100%]">
            {{ item.value }}
          </div>
          <div class="text-xs lg:text-sm">{{ item.label }}</div>
        </div>
      </div>
    </div>
    <div
      class="flex justify-end mt-[60px] lg:absolute bottom-0 right-0 lg:mt-0"
    >
      <img
        src="/images/campaign/live-conference/detective-equipment.webp"
        alt="detective-equipment"
        loading="lazy"
        class="w-full max-w-[425px] lg:max-w-none lg:w-[550px] xl:w-[659px]"
      />
    </div>
  </div>
</template>

<script>
import moment from 'moment';
export default {
  data() {
    return {
      tiktokLink: 'https://www.tiktok.com/@seakun.id',
      countdown: [
        { label: 'hari', value: '00' },
        { label: 'jam', value: '00' },
        { label: 'menit', value: '00' },
        { label: 'detik', value: '00' },
      ],
      timer: null,
    };
  },
  mounted() {
    this.startCountdown();
  },
  beforeDestroy() {
    clearInterval(this.timer);
  },
  methods: {
    startCountdown() {
      const target = moment('2025-09-12T13:30:00+07:00');

      this.timer = setInterval(() => {
        const now = moment();
        const diff = target.diff(now);

        if (diff <= 0) {
          clearInterval(this.timer);
          this.countdown = [
            { label: 'hari', value: '00' },
            { label: 'jam', value: '00' },
            { label: 'menit', value: '00' },
            { label: 'detik', value: '00' },
          ];
        } else {
          const totalSeconds = Math.floor(diff / 1000);

          const days = Math.floor(totalSeconds / (3600 * 24));
          const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600);
          const minutes = Math.floor((totalSeconds % 3600) / 60);
          const seconds = totalSeconds % 60;

          this.countdown = [
            { label: 'hari', value: this.pad(days) },
            { label: 'jam', value: this.pad(hours) },
            { label: 'menit', value: this.pad(minutes) },
            { label: 'detik', value: this.pad(seconds) },
          ];
        }
      }, 1000);
    },
    pad(value) {
      return String(value).padStart(2, '0');
    },
  },
};
</script>
<style scoped>
@media (max-width: 767px) {
  .bg__image {
    background-image: linear-gradient(to bottom, #172828, #07191a);
  }
}
@media (min-width: 768px) {
  .bg__image {
    background-image: linear-gradient(to bottom, #134747, #07191a);
  }
}
</style>
