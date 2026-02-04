<script setup lang="ts">
const isWebView = useIsWebView();

defineProps({
  classContainer: { type: String, default: "tn:px-3 md:!container" },
});

const isHiring = ref(false);
const showSpark1 = ref(false);
const showSpark2 = ref(false);
const showSpark3 = ref(false);

onMounted(() => {
  setInterval(() => {
    showSpark1.value = !showSpark1.value;
  }, 700);
  setInterval(() => {
    showSpark2.value = !showSpark2.value;
  }, 800);
  setInterval(() => {
    showSpark3.value = !showSpark3.value;
  }, 900);
});
</script>

<template>
  <div class="main-font footer py-[64px] lg:py-[100px]" v-if="!isWebView">
    <div
      class="text-white p-4 md:grid md:grid-cols-2 md:justify-between lg:grid-cols-5 lg:gap-8 lg:justify-center gap-8"
      :class="classContainer"
    >
      <div class="max-w-md md:row-span-3 lg:col-span-2 md:pr-10 xl:pr-16">
        <div class="tn:mt-8 tn:mb-6 md:mb-9">
          <!-- <img
            class="tn:h-[30px]"
            src="/images/navbar/brand_seakun.svg"
            alt="tentang seakun"
          /> -->
          <I-Seakun
            class="!h-[36px] !w-[150px] pointer-events-none text-primary"
          />
        </div>
        <p class="tn:text-sm md:text-base my-2 space-y-1">
          Platform pertama di Indonesia yang memberikan layanan Berlangganan
          Bersama agar dapat menikmati fitur premium dengan proses berlangganan
          yang praktis, legal, aman dan murah
        </p>
        <div class="flex space-x-2 xl:space-x-3 my-3">
          <a href="https://instagram.com/seakun.id" target="_blank"
            ><img src="/images/footer/instagram.svg" alt="instagram icon"
          /></a>
          <a href="https://twitter.com/OfficialSeakun" target="_blank"
            ><img src="/images/footer/twitter.svg" alt="twitter icon"
          /></a>
          <a href="https://www.linkedin.com/company/seakun-id/" target="_blank"
            ><img src="/images/footer/linkedin.svg" alt="linkedin icon"
          /></a>
        </div>
        <div class="text-sm text-white leading-[22px] pt-3 max-w-[312px]">
          <p>
            Sudah terdaftar sebagai penyedia media elektronik di Kominfo
            <img
              src="/images/footer/shield-check.svg"
              alt="check"
              class="inline w-[18px] h-[18px] mb-1"
            />
          </p>
        </div>
      </div>
      <div class="tn:my-4 mt-10 md:mt-0">
        <h1 class="font-bold tn:text-lg md:text-2xl tn:my-8 lg:mb-4 xl:mb-8">
          Seakun
        </h1>
        <ul class="tn:text-sm md:text-base my-2 space-y-4 xl:space-y-4">
          <li>
            <a
              href="https://seakun.id/about-us"
              target="_blank"
              rel="noopener noreferrer"
            >
              Tentang Kami
            </a>
          </li>

          <li>
            <a
              href="https://seakun.id/info/scheme-of-price"
              target="_blank"
              rel="noopener noreferrer"
            >
              Skema Harga
            </a>
          </li>
          <li>
            <a
              href="https://seakun.id/terms-of-use"
              target="_blank"
              rel="noopener noreferrer"
            >
              Syarat dan Ketentuan
            </a>
          </li>
          <li>
            <a
              href="https://seakun.id/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
            >
              Kebijakan Privasi
            </a>
          </li>
          <li>
            <a
              class="hover:no-underline"
              href="https://forms.gle/t1AbaxnjEtJr8NAPA"
              target="_blank"
              >Laporan Kendala</a
            >
          </li>
          <li>
            <a
              href="https://seakun.id/tip"
              target="_blank"
              rel="noopener noreferrer"
            >
              Tip untuk Seakun
            </a>
          </li>
          <!-- <li>
            <nuxt-link class="hover:no-underline" to="/"
              >Karir
              <span v-if="isHiring" class="hiring text-primary font-mono">
                ..we're hiring</span
              >
            </nuxt-link>
          </li> -->
        </ul>
      </div>
      <div class="tn:my-4 mt-10 lg:mt-0">
        <h1 class="font-bold tn:text-lg md:text-2xl tn:my-8 lg:mb-4 xl:mb-8">
          Produk
        </h1>
        <ul class="tn:text-sm md:text-base my-2 space-y-4 xl:space-y-4">
          <li>
            <a
              href="https://seakun.id/#product-digital"
              target="_blank"
              rel="noopener noreferrer"
            >
              Produk Digital
            </a>
          </li>
          <li>
            <a
              href="https://seakun.id/#product-ondemand"
              target="_blank"
              rel="noopener noreferrer"
            >
              Produk Non Digital
            </a>
          </li>
          <!-- <li>
            <nuxt-link class="hover:no-underline" to="/"
              >Program Patungan</nuxt-link
            >
          </li> -->
          <!-- <li>
            <nuxt-link class="hover:no-underline" to="/"
              >Program Sekeranjang</nuxt-link
            >
          </li> -->
          <li class="relative max-w-max">
            <a
              href="https://seakun.id/sekurban"
              target="_blank"
              rel="noopener noreferrer"
            >
              Sequrban
            </a>
          </li>
          <li class="relative max-w-max">
            <a
              href="https://seakun.id/seglowup"
              target="_blank"
              rel="noopener noreferrer"
            >
              SeGlowUp
            </a>

            <img
              class="transition-opacity ease-in-out delay-50 duration-500 absolute top-0 -right-1 w-[9px]"
              :class="`${showSpark1 ? 'opacity-100' : 'opacity-20'}`"
              src="/images/footer/spark.svg"
              alt="spark"
            />
            <img
              class="transition-opacity ease-in-out delay-50 duration-500 absolute bottom-1 -right-2 w-[8px]"
              :class="`${showSpark2 ? '!opacity-100' : '!opacity-20'}`"
              src="/images/footer/spark.svg"
              alt="spark"
            />
            <img
              class="transition-opacity ease-in-out delay-50 duration-500 absolute top-0 -right-4 w-[12px]"
              :class="`${showSpark3 ? '!opacity-100' : '!opacity-20'}`"
              src="/images/footer/spark.svg"
              alt="spark"
            />
          </li>
        </ul>
      </div>
      <div class="tn:my-4 mt-10 lg:mt-0 relative">
        <h1 class="font-bold tn:text-lg md:text-2xl tn:my-8 lg:mb-4 xl:mb-8">
          Hubungi Kami
        </h1>
        <div class="tn:text-sm md:text-base my-2 space-y-4 xl:space-y-4">
          <div class="flex space-x-2">
            <img src="/images/footer/email-icon.svg" alt="#" />
            <a href="mailto:admin@seakun.id">
              <p>admin@seakun.id</p>
            </a>
          </div>
          <!-- <div class="flex space-x-2">
            <img src="/images/footer/telegram.svg" alt="#" />
            <a href="https://t.me/seakunid">@seakunid (telegram)</a>
          </div> -->
          <div class="flex space-x-2 items-center">
            <img src="/images/footer/whatsapp.svg" alt="#" />
            <a
              href="https://api.whatsapp.com/send?phone=6282124852235"
              target="_blank"
              rel="noopener noreferrer"
              >082124852235</a
            >
          </div>
          <div class="flex space-x-2 items-start">
            <img class="ml-1" src="/images/footer/time-circle.svg" alt="#" />
            <div class="space-y-1">
              <p class="font-bold">Jam Operasional</p>
              <p>Setiap Hari</p>
              <p>09.00 - 21.00 WIB</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="text-center text-white tn:py-2 lg:py-4">
      <p>&copy; 2020 - 2025 PT Seakun Global Teknologi</p>
    </div>
  </div>
</template>

<style>
.footer {
  background-color: #2d2d2d;
}
</style>
