<template>
  <div class="bg__image py-[49px] md:py-[70px] lg:py-[100px] relative">
    <img
      src="/images/campaign/lottery-code/banner-spider-web.webp"
      alt="spider-web"
      class="hidden xl:block absolute top-0 right-0 xl:w-[200px] 2xl:w-[235px]"
    />
    <main class="container-sekurban-new">
      <div
        class="w-full bg__banner pt-[33px] pb-[194px] md:pb-5 lg:pb-[35px] rounded-[15px] relative md:flex md:justify-between"
      >
        <div>
          <div
            class="px-6 mx-auto md:mx-0 md:max-w-[470px] lg:max-w-[600px] text-center md:text-left tracking-[0%] leading-[100%]"
          >
            <p class="text-[15px] md:text-lg lg:text-[22px] font-semibold">
              Rebutan E-wallet <span class="font-bold">Rp20.000</span> &
              <span class="font-bold">Rp50.000</span>
              setiap hari!
            </p>
            <p
              class="text-[#CC4F00] font-semibold mt-1 md:mt-[2px] lg:mt-1 text-base md:text-lg lg:text-[22px]"
            >
              Dengan total 60+ pemenang selama misi berlangsung
            </p>
            <p class="text-xs md:text-sm lg:text-base mt-2">
              Misi Spesial tidak berpengaruh ke grand prize, melainkan menambah
              kesempatan menang hadiah harian!
            </p>
            <Button
              label="Selesaikan Misi"
              variant="primary"
              addClass="!w-full md:max-w-[157px] mt-6 lg:mt-8 text-sm font-semibold h-10 rounded-[6px]"
              @click="$router.push('/Anniv5eakun/file/6')"
              disabled
            />
          </div>
        </div>
        <img
          src="/images/campaign/lottery-code/file-6.webp"
          alt="file-6"
          class="h-[177px] md:h-[195px] lg:h-[231px] absolute block bottom-0 right-0"
        />
      </div>
    </main>
  </div>
</template>

<script>
import Button from '~/components/atoms/Button.vue';
export default {
  components: {
    Button,
  },
};
</script>
<style scoped>
@media (max-width: 767px) {
  .bg__image {
    background-image: linear-gradient(to bottom, #0a3333, #162828);
  }
  .bg__banner {
    background-image: linear-gradient(to right bottom, #ffe670, #a1ffce);
  }
}
@media (min-width: 768px) {
  .bg__image {
    background-image: linear-gradient(to bottom, #0a3333 0%, #004a4a 100%);
  }
  .bg__banner {
    background-image: linear-gradient(to right, #ffe670, #a1ffce);
  }
}
</style>
