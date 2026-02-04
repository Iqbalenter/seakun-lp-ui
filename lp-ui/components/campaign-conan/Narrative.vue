<template>
  <div
    id="narative-section"
    class="bg__image bg-cover bg-center text-white relative overflow-hidden"
  >
    <div class="container-sekurban-new pt-[72px] md:pt-20">
      <div
        class="md:max-w-[400px] lg:max-w-[500px] xl:max-w-[550px] 2xl:max-w-[655px]"
      >
        <section
          class="text-[20px] md:text-[22px] lg:text-[26px] xl:text-[30px] leading-7 md:leading-8 lg:leading-9 xl:leading-[44px]"
        >
          <p class="font-semibold">Minsea diculik…</p>
          <p class="font-medium">tepat di ulang tahun ke-5 Seakun!</p>
        </section>
        <p
          class="mt-1 md:mt-2 lg:mt-3 xl:mt-4 leading-6 lg:leading-[26px] xl:leading-[30px] tracking-normal text-sm lg:text-base xl:text-[20px]"
        >
          Kamu menerima
          <span class="font-semibold">5 file misi dan 1 operasi</span>, tapi
          dengan <span class="font-semibold">waktu terbatas</span>.
          <span class="font-semibold"
            >Setiap file berisi satu misi penting</span
          >
          yang bisa
          <span class="font-semibold">menguak keberadaan Minsea.</span>
        </p>
      </div>
      <div
        class="max-w-[238px] md:max-w-[450px] lg:max-w-[470px] xl:max-w-[590px] bg-[#FFFFFF33] w-fit border-2 md:border-none border-[#ffff] rounded-[14px] md:rounded-[50px] font-semibold p-3 md:py-2 md:px-4 xl:py-3 xl:px-[35px] tracking-normal leading-5 xl:leadimg-[30px] mt-12 md:mt-5 lg:mt-6 xl:mt-8 md:text-center italic !text-left lg:!text-center"
      >
        <p class="text-xs md:text-sm xl:text-[20px]">
          Selesaikan 5 misi untuk kumpulin kode undian Grand Prize!
          <br class="md:hidden lg:block" />
          <span
            class="text-[10px] font-bold italic mt-1 md:font-semibold md:mt-0 md:text-sm xl:text-[20px] xl:leading-[30px]"
            >Tenang, tiap misi terdapat kode undian kok!</span
          >
        </p>
      </div>
      <div>
        <img
          src="/images/campaign/narrative/conan.webp"
          alt="detective"
          class="w-[223px] md:w-[263px] lg:w-[334px] relative z-30 mt-[60px] md:mt-[56px] -ml-5"
          loading="lazy"
        />
      </div>
    </div>
    <!-- Black Floor -->
    <div class="absolute left-0 right-0 h-[70px] bg-[#032121] bottom-0" />
    <img
      src="/images/campaign/narrative/investigation-board-mobile.webp"
      alt="investigation-board"
      class="h-[395px] absolute right-0 bottom-[12px] md:hidden"
      loading="lazy"
    />
    <img
      src="/images/campaign/narrative/investigation-board.webp"
      alt="investigation-board"
      class="h-[400px] lg:h-[450px] xl:h-[650px] hidden md:block absolute right-0 bottom-[12px]"
      loading="lazy"
    />
    <img
      src="/images/campaign/narrative/spider-web.webp"
      alt="spider-web"
      class="h-[147px] md:h-[181px] absolute left-0 bottom-[69px]"
      loading="lazy"
    />
  </div>
</template>

<script>
export default {};
</script>

<style scoped>
@media (max-width: 767px) {
  .bg__image {
    background-image: url('/images/campaign/narrative/wall-mobile.webp'),
      linear-gradient(to bottom, #094948, #022e2e);
  }
}
@media (min-width: 768px) {
  .bg__image {
    background-image: url('/images/campaign/narrative/wall.webp'),
      linear-gradient(to bottom, #094948, #022e2e);
  }
}
</style>
