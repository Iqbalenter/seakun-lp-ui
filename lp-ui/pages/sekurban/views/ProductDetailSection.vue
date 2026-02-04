<template>
  <div id="product-detail-sekurban" class="bg-[#28055D] pt-6">
    <div class="pt-5 pb-5 md:pb-0 lg:py-10 container-sekurban-new">
      <div
        class="flex flex-col lg:flex-row items-center justify-center gap-5 md:gap-6 lg:gap-9"
      >
        <!-- Mobile Carousel -->
        <div class="w-full block lg:hidden">
          <div
            class="cow-gallery w-full mx-auto overflow-hidden rounded-[12px] relative"
          >
            <div
              @click="slideLeft"
              class="bg-primary absolute left-[10px] top-1/2 transform -translate-y-1/2 w-[38px] h-[38px] rounded-full flex justify-center items-center cursor-pointer z-10"
              :class="{ 'opacity-70': activeSlider == 1 }"
            >
              <img
                src="/images/icons/atoms/chevron-white-left.svg"
                alt="chevron"
              />
            </div>
            <div
              @click="slideRight"
              class="bg-primary absolute right-[10px] top-1/2 transform -translate-y-1/2 rotate-180 w-[38px] h-[38px] rounded-full flex justify-center items-center cursor-pointer z-10"
              :class="{ 'opacity-70': activeSlider == cowImages.length }"
            >
              <img
                src="/images/icons/atoms/chevron-white-left.svg"
                alt="chevron"
              />
            </div>
            <div
              class="absolute left-1/2 transform -translate-x-1/2 bottom-4 flex justify-center items-center space-x-2 z-10"
            >
              <div
                v-for="(cow, id) in cowImages"
                :key="id"
                @click="activeSlider = id + 1"
                class="rounded-full transition-all ease-in-out delay-50"
                :class="`${
                  activeSlider === id + 1
                    ? 'w-[6px] h-[6px] bg-primary'
                    : 'w-[6px] h-[6px] bg-white cursor-pointer'
                }`"
              ></div>
            </div>
            <div>
              <img
                :src="`/images/sekurban-new/cow/cow-${activeSlider}.jpg`"
                alt="foto sapi"
              />
            </div>
          </div>
        </div>

        <!-- Detail Explanation -->
        <div class="w-full lg:w-[322px] lg:mt-0">
          <div
            class="text-xs md:text-sm font-bold bg-white/20 text-white py-1 lg:py-1.5 px-2 lg:px-3 inline-block rounded-lg"
          >
            Detail Hewan Kurban
          </div>
          <h1
            class="text-white text-xl md:text-2xl lg:text-3xl font-bold mt-2 mb-1 lg:mb-3"
          >
            Detail Sapi Kurban
          </h1>
          <p class="text-white text-xs md:text-sm font-normal leading-[22px]">
            Berikut ini detail hewan sapi yang akan menjadi hewan kurban pada
            Program Patungan Kurban yang diadakan oleh
            <span class="font-bold">Seakun</span> dan
            <span class="font-bold">Kitabisa</span>
          </p>

          <div class="grid grid-cols-2 gap-4 lg:hidden mt-2">
            <div
              v-for="(cow, id) in cowInformations"
              :key="id"
              class="bg-white/20 rounded-[10px] py-3 px-4"
            >
              <div class="flex-col items-center">
                <div class="flex items-center gap-2 mb-1">
                  <img :src="cow.icon" class="h-[16px]" />
                  <p class="text-white text-xs md:text-sm font-normal">
                    {{ cow.label }}
                  </p>
                </div>
                <p class="text-xs md:text-sm font-semibold text-white">
                  {{ cow.data }}
                </p>
              </div>
            </div>
          </div>

          <Button
            class="bg-[#08A081] text-base w-full lg:w-[240px] md:text-lg lg:text-[22px] font-bold text-white py-3 mt-6 lg:mt-8 z-10"
            :class="{
              'cursor-not-allowed': isLoadingProviderSekurban,
            }"
            @click="onClickOrder"
            :is-loading="isLoadingProviderSekurban || isLoadingOrder"
            :disabled="!isSekurbanOpen"
          >
            Daftar Sekarang
          </Button>
        </div>

        <!-- Non Mobile Carousel -->
        <div class="relative w-[467px] hidden lg:block">
          <div
            @click="slideLeft"
            class="bg-primary absolute -left-5 top-1/2 transform -translate-y-1/2 -translate-x-0 w-[38px] h-[38px] rounded-full flex justify-center items-center cursor-pointer"
            :class="{ 'opacity-70': activeSlider == 1 }"
          >
            <img
              src="/images/icons/atoms/chevron-white-left.svg"
              alt="chevron"
            />
          </div>
          <div
            @click="slideRight"
            class="bg-primary absolute -right-5 top-1/2 transform -translate-y-1/2 translate-x-0 rotate-180 w-[38px] h-[38px] rounded-full flex justify-center items-center cursor-pointer"
            :class="{ 'opacity-70': activeSlider == cowImages.length }"
          >
            <img
              src="/images/icons/atoms/chevron-white-left.svg"
              alt="chevron"
            />
          </div>
          <div
            class="cow-gallery w-full mx-auto lg:w-[467px] overflow-hidden rounded-[12px]"
          >
            <div
              class="absolute left-1/2 transform -translate-x-1/2 bottom-[15px] flex justify-center items-center space-x-2"
            >
              <div
                v-for="(cow, id) in cowImages"
                :key="id"
                @click="activeSlider = id + 1"
                class="rounded-full transition-all ease-in-out delay-50"
                :class="`${
                  activeSlider === id + 1
                    ? 'w-[6px] h-[6px] bg-primary'
                    : 'w-[6px] h-[6px] bg-white cursor-pointer'
                }`"
              ></div>
            </div>
            <div>
              <img
                :src="`/images/sekurban-new/cow/cow-${activeSlider}.jpg`"
                alt="foto sapi"
                class="w-[467px] h-[320px]"
              />
            </div>
          </div>
        </div>

        <!-- Icons with explanation Non Mobile -->
        <div class="w-[236px] hidden lg:block">
          <div class="flex flex-col gap-4">
            <div class="bg-white/20 rounded-[10px] py-3 px-4">
              <div class="flex gap-2 items-center">
                <div
                  class="bg-white/20 flex justify-center items-center rounded-lg h-[44px] w-[44px]"
                >
                  <img
                    src="/images/sekurban-new/icons/cow.png"
                    class="h-[16.63px]"
                  />
                </div>

                <div>
                  <span class="text-sm font-normal text-white mb-1"
                    >Jenis sapi</span
                  >
                  <p class="text-base font-medium text-white">
                    Jawa, Sulawesi/NTT
                  </p>
                </div>
              </div>
            </div>
            <div class="bg-white/20 rounded-[10px] py-3 px-4">
              <div class="flex gap-2 items-center">
                <div
                  class="bg-white/20 flex justify-center items-center rounded-lg h-[44px] w-[44px]"
                >
                  <img src="/images/sekurban-new/icons/bobot.png" class="h-6" />
                </div>

                <div>
                  <span class="text-sm font-normal text-white mb-1"
                    >Bobot sapi</span
                  >
                  <p class="text-base font-semibold text-white">
                    200-225 KG
                  </p>
                </div>
              </div>
            </div>
            <div class="bg-white/20 rounded-[10px] py-3 px-4">
              <div class="flex gap-2 items-center">
                <div
                  class="bg-white/20 flex justify-center items-center rounded-lg h-[44px] w-[44px]"
                >
                  <img src="/images/sekurban-new/icons/date.svg" class="h-6" />
                </div>

                <div>
                  <span class="text-sm font-normal text-white mb-1"
                    >Umur sapi</span
                  >
                  <p class="text-base font-semibold text-white">Cukup Umur</p>
                </div>
              </div>
            </div>
            <div class="bg-white/20 rounded-[10px] py-3 px-4">
              <div class="flex gap-2 items-center">
                <div
                  class="bg-white/20 flex justify-center items-center rounded-lg h-[44px] w-[44px]"
                >
                  <img
                    src="/images/sekurban-new/icons/heart.svg"
                    class="h-[22px]"
                  />
                </div>

                <div>
                  <span class="text-sm font-normal text-white mb-1"
                    >Kondisi sapi</span
                  >
                  <p class="text-base font-semibold text-white">
                    Sehat & Bebas PMK
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <img
      class="h-auto"
      src="/images/sekurban-new/shapes.webp"
      alt="background"
    />
  </div>
</template>

<script>
import Button from '~/components/atoms/Button.vue';
import { mapGetters } from 'vuex';

export default {
  components: {
    Button,
  },
  data() {
    return {
      isSekurbanOpen: false,
      slider: 1,
      activeSlider: 1,
      cowInformations: [
        {
          icon: '/images/sekurban-new/icons/cow.png',
          label: 'Jenis sapi',
          data: 'Jawa, Sulawesi/NTT',
        },
        {
          icon: '/images/sekurban-new/icons/bobot.png',
          label: 'Bobot sapi',
          data: '200-225 KG',
        },
        {
          icon: '/images/sekurban-new/icons/date.svg',
          label: 'Umur sapi',
          data: 'Cukup Umur',
        },
        {
          icon: '/images/sekurban-new/icons/heart.svg',
          label: 'Kondisi sapi',
          data: 'Sehat & Bebas PMK',
        },
      ],
      cowImages: [
        {
          img: '/images/sekurban-new/cow/cow-1.jpg',
        },
        {
          img: '/images/sekurban-new/cow/cow-2.jpg',
        },
        {
          img: '/images/sekurban-new/cow/cow-3.jpg',
        },
        {
          img: '/images/sekurban-new/cow/cow-4.jpg',
        },
        {
          img: '/images/sekurban-new/cow/cow-5.jpg',
        },
        {
          img: '/images/sekurban-new/cow/cow-6.jpg',
        },
      ],
    };
  },
  computed: {
    ...mapGetters({
      isLoadingProviderSekurban: 'getIsLoadingProviderSekurban',
      isLoadingOrder: 'getLoadingCreateOrder',
    }),
  },
  methods: {
    slideLeft() {
      if (this.activeSlider > 1) {
        this.activeSlider -= 1;
      }
    },
    slideRight() {
      if (this.activeSlider < this.cowImages.length) {
        this.activeSlider += 1;
      }
    },
    onClickOrder() {
      if (this.isSekurbanOpen) {
        this.$emit('onClickOrder');
      }
    }
  },
};
</script>

<style>
.bg-chevron {
  background: rgba(8, 160, 129, 1);
}
.cow-slide-container {
  scroll-snap-type: x mandatory;
  scroll-behavior: smooth;
  touch-action: none !important;
}
.cow-img {
  scroll-snap-align: start;
  scroll-snap-stop: always;
  touch-action: none !important;
}
</style>