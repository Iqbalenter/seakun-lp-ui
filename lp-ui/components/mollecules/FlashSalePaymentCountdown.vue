<template>
  <div
    v-if="timeLeft > 0"
    class="countdown-snackbar z-30 lg:z-50 py-3 md:py-4 lg:py-3 px-4 md:px-5 bg-primary top-[53px] md:top-[64px] lg:top-[0px] rounded-b-lg md:rounded-b-xl"
  >
    <p
      class="text-white font-proxima text-sm lg:text-base font-semibold min-w-[230px] text-center"
    >
      Waktu pembayaran tersisa: {{ formattedTime }}
    </p>
  </div>
</template>

<script>
import moment from 'moment';

export default {
  name: 'PaymentCountdownSnackbar',

  props: {
    data: {
      type: Object,
      default: () => {},
    },
  },

  data() {
    return {
      intervalId: null,
      timeLeft: 0,
    };
  },

  computed: {
    formattedTime() {
      const minutes = Math.floor(this.timeLeft / 60);
      const seconds = this.timeLeft % 60;
      return `${String(minutes).padStart(2, '0')}.${String(seconds).padStart(
        2,
        '0'
      )}`;
    },
  },

  mounted() {
    this.startCountdown();
  },

  beforeDestroy() {
    clearInterval(this.intervalId);
  },

  methods: {
    startCountdown() {
      const createdAt = this.data?.createdAt;
      if (!createdAt) return;

      const DURATION = 5 * 60;
      const endTimestamp = createdAt + DURATION;

      const endTime = moment.unix(endTimestamp);

      this.intervalId = setInterval(() => {
        const now = moment();
        const diff = endTime.diff(now, 'seconds');

        this.timeLeft = diff > 0 ? diff : 0;

        if (this.timeLeft <= 0) {
          clearInterval(this.intervalId);
        }
      }, 1000);
    },
  },
};
</script>

<style scoped>
.countdown-snackbar {
  position: fixed;
  left: 50%;
  transform: translateX(-50%);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
}
.countdown-snackbar {
  transition: transform 0.3s ease, opacity 0.3s ease;
  animation: slideDown 0.35s ease forwards;
}
@keyframes slideDown {
  from {
    transform: translate(-50%, -100%);
    opacity: 0;
  }
  to {
    transform: translate(-50%, 0);
    opacity: 1;
  }
}
</style>
