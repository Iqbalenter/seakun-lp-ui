<template>
  <div class="bg-[#132E64] pt-[30px]" v-if="findProviderHasFlashSale">
    <div class="container">
      <!-- Banner Mobile -->
      <div class="bg-[#0E1F41] flex rounded-lg lg:hidden relative">
        <img
          src="/images/campaign/landing-page/banner-mobile.webp"
          alt="flash-sale"
          class="h-[120px]"
        />
        <div
          class="text-white font-bold text-center flex flex-col sm:flex-row justify-center sm:items-center sm:gap-5 md:gap-12"
        >
          <div class="md:ml-4">
            <p class="text-base">MISI WAKTU KRITIS!</p>
            <p class="text-xs">Diskon potongan harga untuk layanan.</p>
          </div>
          <div
            class="flex items-center justify-center gap-1 sm:gap-2 text-white mt-3 sm:mt-0"
          >
            <div class="time__box md:!w-14 md:!h-12">
              <div class="countdown__time md:!text-sm">
                {{ formatTime(duration.hours()) }}
              </div>
              <div class="countdown__label md:!text-sm">jam</div>
            </div>
            <div class="colon">:</div>
            <div class="time__box md:!w-14 md:!h-12">
              <div class="countdown__time md:!text-sm">
                {{ formatTime(duration.minutes()) }}
              </div>
              <div class="countdown__label md:!text-sm">menit</div>
            </div>
            <div class="colon">:</div>
            <div class="time__box md:!w-14 md:!h-12">
              <div class="countdown__time md:!text-sm">
                {{ formatTime(duration.seconds()) }}
              </div>
              <div class="countdown__label md:!text-sm">detik</div>
            </div>
          </div>
        </div>
        <img
          src="/images/campaign/landing-page/megaphone.webp"
          alt="megaphone"
          class="hidden sm:block h-[80px] md:h-[90px] absolute bottom-0 right-0"
        />
      </div>

      <!-- Banner Desktop -->

      <div
        class="bg-[#0E1F41] rounded-lg hidden lg:flex text-white h-[140px] items-end relative overflow-hidden"
      >
        <img
          src="/images/campaign/landing-page/paper-bag.webp"
          alt="flash-sale"
          class="h-[130px]"
        />
        <div class="flex flex-col justify-center h-full ml-[27px]">
          <div class="bg-[#FFFFFF1F] py-[3px] px-3 rounded-[30px] w-fit">
            <p class="text-[20px] font-bold leading-[100%]">MISI</p>
          </div>
          <p class="text-[30px] font-bold leading-[100%] mt-2">WAKTU KRITIS!</p>
          <div class="flex items-center mt-[3px]">
            <img
              src="/images/campaign/landing-page/mini-flash.svg"
              alt="flash"
              class="h-6"
            />
            <p class="text-base leading-[100%]">
              Diskon potongan harga untuk layanan.
            </p>
          </div>
        </div>

        <img
          src="/images/campaign/landing-page/flash.webp"
          alt="flash"
          class="hidden xl:block h-[150px] ml-5"
        />

        <div class="h-full flex flex-col justify-center ml-8 xl:ml-0">
          <div class="flex items-center justify-center gap-3 text-white mt-3">
            <div :class="boxtimeDesktop">
              <div class="text-[22px] font-semibold">
                {{ formatTime(duration.hours()) }}
              </div>
              <div class="text-sm">jam</div>
            </div>
            <div class="text-sm">:</div>
            <div :class="boxtimeDesktop">
              <div class="text-[22px] font-semibold">
                {{ formatTime(duration.minutes()) }}
              </div>
              <div class="text-sm">menit</div>
            </div>
            <div class="text-sm">:</div>
            <div :class="boxtimeDesktop">
              <div class="text-[22px] font-semibold">
                {{ formatTime(duration.seconds()) }}
              </div>
              <div class="text-sm">detik</div>
            </div>
          </div>
        </div>

        <img
          src="/images/campaign/landing-page/megaphone.webp"
          alt="megaphone"
          class="h-[110px] absolute bottom-0 right-0"
        />
      </div>
    </div>
  </div>
</template>

<script>
import moment from 'moment';
import { mapGetters } from 'vuex';

export default {
  data() {
    return {
      interval: null,
      duration: moment.duration(0),
      targetHour: null, // ← jam target dari API, disimpan di sini
      boxtimeDesktop:
        'w-[78px] h-[68px] leading-[100%] bg-[#019C77] flex flex-col justify-center rounded-lg items-center',
    };
  },
  computed: {
    ...mapGetters({
      providerList: 'getProviders',
    }),
    findProviderHasFlashSale() {
      return this.providerList?.list?.find((item) => item.hasFlashSale) || null;
    },
  },
  watch: {
    findProviderHasFlashSale(newVal) {
      if (newVal?.flashSaleExpiredHour != null) {
        this.targetHour = newVal.flashSaleExpiredHour;
        this.startCountdown();
      }
    },
  },
  methods: {
    formatTime(unit) {
      return unit.toString().padStart(2, '0');
    },
    getTargetTime() {
      if (this.targetHour == null) return moment();
      return moment().set({
        hour: this.targetHour,
        minute: 0,
        second: 0,
        millisecond: 0,
      });
    },
    updateCountdown() {
      const now = moment();
      const targetTime = this.getTargetTime();
      const diff = targetTime.diff(now);

      if (diff <= 0) {
        this.duration = moment.duration(0);
        clearInterval(this.interval);
      } else {
        this.duration = moment.duration(diff);
      }
    },
    startCountdown() {
      if (this.interval) clearInterval(this.interval);

      this.updateCountdown();
      this.interval = setInterval(this.updateCountdown, 1000);
    },
  },
  mounted() {
    if (this.findProviderHasFlashSale?.flashSaleExpiredHour != null) {
      this.targetHour = this.findProviderHasFlashSale.flashSaleExpiredHour;
      this.startCountdown();
    }
  },
  beforeDestroy() {
    clearInterval(this.interval);
  },
};
</script>

<style scoped>
.time__box {
  background-color: #019c77;
  border-radius: 4px;
  text-align: center;
  width: 38px;
  height: 32px;
  display: flex;
  justify-content: center;
  flex-direction: column;
}
.countdown__time {
  font-weight: 600;
  font-size: 12px;
  line-height: 100%;
}
.countdown__label {
  font-size: 10px;
  font-weight: 400;
  line-height: 100%;
}
.colon {
  font-size: 12px;
}
</style>
