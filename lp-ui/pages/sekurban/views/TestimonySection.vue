<template>
  <div class="bg-[#200647]">
    <div id="testimony-sekurban">
      <div class="py-8 container-sekurban-new">
        <div class="relative">
          <img
            class="md:hidden h-[70px] absolute"
            src="/images/sekurban-new/star-1.webp"
            alt="background"
          />
          <img
            class="md:hidden h-[20px] absolute right-10"
            src="/images/sekurban-new/star-2.webp"
            alt="background"
          />
        </div>
        <div class="flex flex-col lg:flex-row items-center justify-between">
          <!-- Gambar (hanya di lg ke atas) -->
          <div class="hidden lg:block">
            <img
              src="/images/sekurban-new/testimoni-image.webp"
              class="h-[432px]"
            />
          </div>
          <!-- Judul Mobile -->
          <h1
            class="text-white block md:hidden text-center text-2xl md:text-2xl font-bold my-5 mx-10"
          >
            Apa Kata Mereka Tentang Program Kami
          </h1>

          <!-- Mobile Testimoni -->
          <div class="md:hidden relative mr-0">
            <div class="flex flex-col gap-4">
              <div v-for="(testi, id) in testimonial" :key="id">
                <div class="shadow-md rounded-xl p-6 w-full bg-white/20">
                  <div class="flex justify-between items-center mb-8">
                    <div class="flex items-center gap-3">
                      <img :src="testi.icon" class="w-8 h-8" />
                      <span class="text-white text-xs font-bold">
                        {{ testi.name }}
                      </span>
                    </div>
                    <div>
                      <img
                        src="/images/sekurban-new/icons/close-tick-white.png"
                        alt="closing quotes"
                        class="w-8"
                      />
                    </div>
                  </div>
                  <p class="text-xs text-white font-normal leading-[22px]">
                    “{{ testi.testi }}”
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Non-Mobile Testimoni + Judul -->
          <div
            class="hidden md:flex flex-col items-start relative mr-0 lg:mr-16 w-full lg:w-[486px]"
          >
            <!-- Judul -->
            <h1
              class="flex flex-col text-white text-xl md:text-2xl font-bold text-left mb-6 lg:mb-8"
            >
              Apa Kata Mereka Tentang
              <h1>Program Kami</h1>
            </h1>

            <!-- Navigasi -->
            <div
              @click="slideLeft"
              class="bg-white/20 flex absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-5 lg:-translate-x-14 w-[38px] h-[38px] rounded-full justify-center items-center cursor-pointer z-10"
              :class="{ 'opacity-70': activeSlider == 1 }"
            >
              <img
                src="/images/icons/atoms/chevron-white-left.svg"
                alt="chevron"
              />
            </div>
            <div
              @click="slideRight"
              class="bg-white/20 flex absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-5 lg:translate-x-14 rotate-180 w-[38px] h-[38px] rounded-full justify-center items-center cursor-pointer z-10"
              :class="{ 'opacity-70': activeSlider == testimonial.length }"
            >
              <img
                src="/images/icons/atoms/chevron-white-left.svg"
                alt="chevron"
              />
            </div>

            <!-- Testimoni -->
            <div class="relative w-full">
              <div
                v-for="(testi, id) in testimonial"
                :key="id"
                v-show="activeSlider === id + 1"
              >
                <div
                  class="shadow-md rounded-xl md:p-8 lg:p-6 w-full bg-white/20"
                >
                  <div class="flex justify-between items-center md:mb-6 mb-8">
                    <div class="flex items-center gap-3">
                      <img :src="testi.icon" />
                      <span class="text-base font-bold text-white">
                        {{ testi.name }}
                      </span>
                    </div>
                    <div>
                      <img
                        src="/images/sekurban-new/icons/close-tick-white.png"
                        alt="closing quotes"
                        class="w-8"
                      />
                    </div>
                  </div>
                  <p
                    class="md:text-sm text-base text-white font-normal leading-6"
                  >
                    “{{ testi.testi }}”
                  </p>
                </div>
              </div>
            </div>
          </div>
          <!-- End Non-Mobile -->
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      activeSlider: 1,
      testimonial: [
        {
          icon: '/images/sekurban-new/icons/woman-1.svg',
          name: 'A*****a',
          testi:
            'Alhamdulilah sekurban sangat membantu. Untuk patungan kurban, Laporan pemotongan juga lengkap jd saya mengetahui kapan dimana dan seperti apa hewan kurbannya',
        },
        {
          icon: '/images/sekurban-new/icons/man-1.svg',
          name: 'A*** ****f *********h',
          testi:
            'Kemarin kebetulan pengen banget bisa ikutan kurban. Kalo di kampung saya sebenarnya ada tapi harus nunggu giliran yang lama, selain itu juga nanti kalo pun dapat koordinasinya bakal susah. Terus Alhamdulillah ada info tentang sekurban. Jadi terbantu deh pelaksanaan niat baik untuk ikut berkurban.',
        },
        {
          icon: '/images/sekurban-new/icons/man-2.svg',
          name: 'S***** ******o',
          testi:
            'Puas atas layanan sekurban, memudahkan bagi customer seakun yg ingin berkurban tanpa perlu repot keluar rumah, tinggal transaksi melalui hp sudah bs berkurban dan amanah tentunya',
        },
      ],
    };
  },
  methods: {
    slideLeft() {
      if (this.activeSlider > 1) {
        this.activeSlider -= 1;
      }
    },
    slideRight() {
      if (this.activeSlider < this.testimonial.length) {
        this.activeSlider += 1;
      }
    },
  },
};
</script>

<style>
.bg-chevron {
  background: rgba(8, 160, 129, 1);
}
</style>
