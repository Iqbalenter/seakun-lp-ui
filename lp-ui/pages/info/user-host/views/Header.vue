<template>
  <div class="container  mt-[73px] md:mt-[118px] bg-[#FBFDFC] md:pb-[62px]">
    <div class="flex items-center gap-2 text-sm">
      <Breadcrumb :text="'User Host Information Center'" />
    </div>
    <div class="flex  mt-7 md:mt-6">
      <div class="w-full md:!w-[592px]">
        <h1
          class="text-secondary text-xl md:text-4xl text-center md:text-left font-bold mb-4"
        >
          User Host Information Center
        </h1>
        <div class=" text-xs md:text-base font-normal leading-5 md:leading-6 text-justify">
          Program User Host merupakan fitur yang dihadirkan oleh Seakun.id untuk
          memberikan kewenangan ke salah satu anggota member di dalam satu grup
          berlangganan bersama untuk melakukan administrasi ke provider
          tertentu. Administrasi tersebut bisa berupa pendaftaran atau melakukan
          pembayaran ke provider tersebut. Jika kamu menjadi User Host di
          Seakun.id, kamu akan mendapatkan benefit dari Seakun.id yaitu sebagai
          berikut.
        </div>
        <div class="flex flex-col lg:flex-row gap-4 mt-5">
          <div
            class="w-full md:w-[234px] h- flex flex-col items-center rounded-lg border border-[#E3F1EE]"
          >
            <div
              class="w-full h-[124px] md:h-[88px] bg-[#E8F5DA] flex items-center justify-center rounded-t-lg relative"
            >
              <img
                src="/images/info/benefit-1.webp"
                alt="benefit 1"
                class="w-[141px] md:w-[100px] absolute bottom-0 left-1/2 transform -translate-x-1/2"
              />
            </div>
            <div class="text-center text-xs mt-2 mb-[12px]  md:mb-[14px] mx-[25px] md:mx-[14px] leading-5">
              Mendapatkan benefit bebas biaya admin setiap bulannya untuk provider yang disubscribe menjadi User Host
            </div>
          </div>
          <div
            class="w-full md:w-[234px]  flex flex-col items-center rounded-lg border border-[#E3F1EE]"
          >
            <div
              class="w-full  h-[124px] md:h-[88px] bg-[#E8F5DA] flex items-center justify-center rounded-t-lg relative"
            >
              <img
                src="/images/info/benefit-2.webp"
                alt="benefit 1"
                class="w-[183px] md:w-[130px]  absolute bottom-0 left-1/2 transform -translate-x-1/2"
              />
            </div>
            <div class="text-center text-xs mt-2 mb-[12px]  md:mb-[14px] mx-[25px] md:mx-[14px] leading-5">
              Berkesempatan mendapatkan giveaway (smartwatch, smartphone dan
              lainnya) yang diadakan Seakun.id
            </div>
          </div>
        </div>
      </div>
      <div class="ml-[60px] mt-[30px] hidden md:block">
        <img src="/images/info/hero.webp" class="w-[450px]" alt="" />
      </div>
    </div>
    <div
      class="max-w-full md:max-w-[1120px] md:h-[230px] bg-[#FFCBC6] mt-[28px] md:mt-[50px] bg-[url('/images/info/banner.webp')] bg-cover rounded-[15px] pt-[17px] md:pt-[32px] pl-[19px] md:pl-[57px] pb-[17px] md:pb-[31px] pr-3 leading-[22px]"
    >
      <div class="md:w-[661px]">
        <div class="relative">
          <div
            class=" inter relative text-[#DD3D3D] text-[20px] md:text-[34px] font-extrabold leading-[40px] z-20"
          >
            Pengumuman!
          </div>
          <div
            class=" inter absolute text-white text-[20px] md:text-[34px] font-extrabold leading-[40px] z-10 ml-[4px] mt-[-37px]"
          >
            Pengumuman!
          </div>
        </div>

        <div
          class="text-xs sm:text-sm md:text-base font-normal  leading-[22px] md:leading-[28px]"
        >
          Per-1 September 2024, pengembalian dana ke user host dikenakan biaya
          transfer sebesar <span class="font-bold">Rp750/transaksi</span>.
          Kebijakan ini diambil untuk mendukung keberlanjutan layanan dan
          memastikan proses yang lebih efisien bagi semua pihak. Terima kasih
          atas pengertian dan dukungannya.
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Breadcrumb from '~/components/atoms/Breadcrumb.vue';

export default {
  components: {
    Breadcrumb,
  },
};
</script>

<style>
.header {
  background: linear-gradient(
    180deg,
    rgba(244, 249, 248, 0.1) 0%,
    #f4f9f8 100%
  );
}
.inter {
  font-family: "Inter", sans-serif;
  font-optical-sizing: auto;
}
</style>