<template>
  <BaseSection
    title="Fitur-fitur Rekafin"
    description="Berikut ini fitur-fitur yang akan kamu dapatkan apabila berlangganan Rekafin. "
    classWrapper="min-h-[690px] md:min-h-0"
  >
    <Menu
      :planType="planType"
      :selectedType="selectedType"
      @onSelectType="onSelectType"
    />
    <div
      class="mt-7 md:mt-10 lg:mt-[60px] relative flex items-center justify-center overflow-hidden w-full gap-4 mx-auto"
    >
      <div class="hidden lg:block">
        <ButtonChevron
          mode="left"
          addClass="!w-6 !h-6"
          :class="{ 'opacity-50': currentIndex === 0 }"
          :disabled="currentIndex === 0"
          @click-chevron="prevSlide"
        />
      </div>

      <!-- Wrapper slide -->
      <div
        class="relative w-full max-w-[425px] md:max-w-[500px] lg:max-w-[704px] md:!min-h-[270px] h-full lg:h-[295px]"
        :class="[isWhatsappContent ? 'min-h-[440px]' : 'min-h-[500px]']"
        @touchstart="handleTouchStart"
        @touchend="handleTouchEnd"
      >
        <!-- tambahin tinggi -->
        <transition :name="transitionName" mode="out-in">
          <div
            :key="currentIndex"
            class="lg:absolute w-full lg:h-full flex flex-col md:flex-row md:justify-between gap-3 md:gap-4 lg:gap-5 p-4 bg-[#F4FBF9] border border-[#D7E9E4] rounded-xl"
          >
            <div class="text-sm">
              <div class="flex gap-1">
                <p class="font-semibold leading-[165%] tracking-normal">
                  {{ currentIndex + 1 }}.
                </p>
                <h3 class="font-semibold leading-[165%] tracking-normal">
                  {{ currentSlide.title }}
                </h3>
              </div>
              <div
                v-if="currentSlide.example || currentSlide.label"
                class="mt-2 px-3 py-[10px] bg-[#E4F5F0] border border-[#D7ECE6] rounded-[6px]"
              >
                <p
                  v-if="currentSlide.example"
                  class="font-bold text-[#536471] leading-[18px] tracking-normal"
                >
                  Contoh:
                </p>
                <p
                  v-if="currentSlide.example"
                  class="font-semibold text-[#536471] leading-[18px] tracking-normal"
                >
                  {{ currentSlide.example }}
                </p>
                <div v-if="currentSlide.label">
                  <p
                    v-if="currentSlide.label.key"
                    class="font-bold text-[#536471] leading-[18px] tracking-normal"
                  >
                    {{ currentSlide.label.key }}
                  </p>
                  <p
                    v-if="currentSlide.label.value"
                    class="font-semibold text-[#536471] leading-[18px] tracking-normal"
                  >
                    {{ currentSlide.label.value }}
                  </p>
                </div>
              </div>
            </div>
            <div class="h-full">
              <img
                :src="imgSrc(currentIndex + 1)"
                alt="preview"
                class="rounded-[6px] w-full h-auto md:w-auto md:h-[224px] lg:h-[263px] mx-auto md:mx-0"
              />
            </div>
          </div>
        </transition>
      </div>
      <div class="hidden lg:block">
        <ButtonChevron
          mode="right"
          addClass="!w-6 !h-6"
          :class="{ 'opacity-50': currentIndex === slides.length - 1 }"
          :disabled="currentIndex === slides.length - 1"
          @click-chevron="nextSlide"
        />
      </div>
    </div>
    <div class="flex items-center justify-center mt-5 gap-5 lg:hidden">
      <ButtonChevron
        mode="left"
        addClass="!w-[26px] !h-[26px]"
        :class="{ 'opacity-50': currentIndex === 0 }"
        :disabled="currentIndex === 0"
        @click-chevron="prevSlide"
      />
      <ButtonChevron
        mode="right"
        addClass="!w-[26px] !h-[26px]"
        :class="{ 'opacity-50': currentIndex === slides.length - 1 }"
        :disabled="currentIndex === slides.length - 1"
        @click-chevron="nextSlide"
      />
    </div>
  </BaseSection>
</template>

<script>
import BaseSection from './BaseSection.vue';
import Menu from './PlanAndPricing/Menu.vue';
import ButtonChevron from '~/components/atoms/ButtonChevron.vue';
export default {
  components: {
    BaseSection,
    Menu,
    ButtonChevron,
  },
  data() {
    return {
      selectedType: 'Via Whatsapp',
      currentIndex: 0,
      screenWidth: 0,
      transitionName: 'slide-left',
      viaWhatsapp: [
        {
          title: 'Catat Transaksi Tanpa Format Baku',
          example: 'Makan malam 30K via BCA',
        },
        {
          title: 'Catat dengan tanggal khusus (custom date)',
          example: 'Makan siang 25K via BCA tanggal 17 Agustus',
        },
        {
          title: 'Input banyak transaksi sekaligus (bulking)',
          example: 'Makan siang 20K, kopi 15K',
        },
        {
          title: 'Cek pemasukan & pengeluaran (periode fleksibel)',
          example: 'Tolong kirim info pemasukan dan pengeluaran hari ini',
        },
        {
          title: 'Cek saldo terakhir kapan saja',
          example: 'Tolong kirim info pemasukan dan pengeluaran hari ini',
        },
        {
          title: 'Kirim foto bill/kwitansi',
          label: {
            value: 'Sistem akan otomatis membacanya',
          },
        },
        {
          title: 'Cek mutasi',
          example: 'Cek mutasi dari tanggal 17 Agustus sampai 20 Agustus',
        },
        {
          title: 'Cek summary rekening',
          example: 'Cek summary rekening',
        },
        {
          title: 'Cek summary kategori',
          example: 'Cek summary rekening',
        },
        {
          title: 'Hapus catatan transaksi',
          label: {
            key: 'Hapus banyak catatan:',
            value: 'hapus CF-LOOO5G65O2WG, CF-WPM82NSUYE22',
          },
        },
      ],
      viaDashboard: [
        {
          title: 'Edit dan hapus catatan',
        },
        {
          title: 'Filter catatan sesuai kebutuhan',
        },
        {
          title: 'Lihat ringkasan pemasukan dan pengeluaran',
        },
        {
          title: 'Analisa pengeluaran berdasarkan rekening atau dompet',
        },
      ],
      planType: [
        {
          name: 'Via Whatsapp',
        },
        {
          name: 'Via Dashboard',
        },
      ],
    };
  },
  computed: {
    isWhatsappContent() {
      return this.selectedType === 'Via Whatsapp';
    },
    currentSlide() {
      return this.slides[this.currentIndex];
    },
    slides() {
      return this.isWhatsappContent ? this.viaWhatsapp : this.viaDashboard;
    },
  },
  mounted() {
    this.screenWidth = this.$screenSize.getScreenWidth();

    this.removeResizeListener = this.$screenSize.onScreenWidthChange(
      (width) => {
        this.screenWidth = width;
      }
    );
  },
  methods: {
    onSelectType(val) {
      this.currentIndex = 0;
      this.selectedType = val;
    },

    nextSlide() {
      if (this.currentIndex < this.slides.length - 1) {
        this.transitionName = 'slide-left';
        this.currentIndex++;
      }
    },
    prevSlide() {
      if (this.currentIndex > 0) {
        this.transitionName = 'slide-right';
        this.currentIndex--;
      }
    },
    handleTouchStart(e) {
      this.startX = e.changedTouches[0].clientX;
    },
    handleTouchEnd(e) {
      this.endX = e.changedTouches[0].clientX;
      const diff = this.startX - this.endX;

      if (Math.abs(diff) > 50) {
        if (diff > 0) {
          this.nextSlide();
        } else {
          this.prevSlide();
        }
      }
    },
    imgSrc(index) {
      if (this.isWhatsappContent) {
        return `/images/rekafin/feature/whatsapp/${index}.webp`;
      } else {
        return this.screenWidth < 768
          ? `/images/rekafin/feature/dashboard/mobile/${index}.webp`
          : `/images/rekafin/feature/dashboard/desktop/${index}.webp`;
      }
    },
  },
};
</script>
<style>
.slide-left-enter-active,
.slide-left-leave-active {
  transition: all 0.2s ease-out;
  position: absolute;
  width: 100%;
}
.slide-left-enter {
  transform: translateX(100%);
  opacity: 0.8;
}
.slide-left-leave-to {
  transform: translateX(-100%);
  opacity: 0.8;
}

.slide-right-enter-active,
.slide-right-leave-active {
  transition: all 0.2s ease-in;
  position: absolute;
  width: 100%;
}
.slide-right-enter {
  transform: translateX(-100%);
  opacity: 0.8;
}
.slide-right-leave-to {
  transform: translateX(100%);
  opacity: 0.8;
}
</style>
