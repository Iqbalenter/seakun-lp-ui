<template>
  <div class="background__gradient relative mt-6">
    <div
      class="pt-7 max-w-[328px] lg:max-w-[500px] mx-auto text-center tracking-[0%] relative md:pb-5 lg:pb-6"
    >
      <section
        class="flex justify-center gap-1 items-center font-semibold text-[#474747]"
      >
        <img
          src="/images/rekafin/icons/rekafin.png"
          alt="rekafin."
          class="h-3 lg:h-[13.09px]"
        />
        <p class="text-xs md:text-sm">
          powered by <span class="text-primary">Seakun</span>
        </p>
      </section>

      <p
        class="text-[20px] lg:text-[26px] xl:text-[32px] text-[#3A519D] leading-[30px] font-bold lg:mt-1"
      >
        AI Asisten Keuangan di Whatsapp
      </p>
      <div class="max-w-[258px] lg:max-w-[550px] mx-auto">
        <p class="text-sm leading-[18px] lg:text-base xl:text-[18px]">
          Catat transaksimu di Whatsapp, <span> Rekafin</span>
          otomatis merekapnya.
        </p>
        <!-- Discount label -->
        <div
          class="flex items-center gap-1 py-[3.5px] px-[7.5px] lg:px-[8.5px] lg:py-1 bg-[#FFFD7F] border border-[#DFDC44] rounded-[6px] w-fit mx-auto mt-2"
        >
          <img
            src="/images/rekafin/icons/discount.svg"
            alt="rekafin."
            class="h-[18px]"
          />
          <p class="text-xs lg:text-sm text-[#CE0600] font-semibold italic">
            Harga Super Hemat!
          </p>
        </div>
        <!-- Discount price -->
        <div class="flex items-center justify-center gap-2 mt-4">
          <div class="relative w-fit">
            <p class="text-[#536471] text-xs lg:text-sm font-semibold">
              Rp45.000
            </p>

            <div
              class="absolute w-[55px] h-[2px] bg-[#FE3434] rounded top-[7px] rotate-[6deg]"
            />
          </div>
          <p class="text-sm tracking-[0%] leading-5">
            <span
              class="text-[20px] lg:text-[24px] font-bold lg:font-extrabold text-[#CE0600]"
              >Rp25.000</span
            >
            /bulan
          </p>
        </div>

        <!--  -->
        <p
          class="text-xs lg:text-sm font-bold italic leading-[18px] text-[#00A000] mt-2"
        >
          Gratis 1 bulan untuk langganan minimal 6 bulan
        </p>
        <!--  -->
        <div
          class="flex flex-col-reverse lg:flex-row lg:justify-center gap-3 md:gap-4 mt-3"
        >
          <Button
            class="py-2 w-full !font-medium !leading-6 !rounded-[6px] lg:max-w-[180px] xl:max-w-[210px] bg-white border border-primary text-primary"
            @click="$router.push('/rekafin')"
          >
            <div class="flex justify-center gap-1 items-center">
              <p>Lihat Selengkapnya</p>
              <img
                src="/images/rekafin/icons/arrow-primary.svg"
                alt="arrow"
                class="hidden md:block"
              />
            </div>
          </Button>
          <Button
            variant="primary"
            class="py-2 w-full !font-medium !leading-6 !rounded-[6px] lg:max-w-[180px] xl:max-w-[210px] border border-primary"
            @click="goToPDP"
          >
            <div class="flex justify-center gap-1 items-center">
              <p>Mulai Berlangganan</p>
              <img
                src="/images/rekafin/icons/arrow.svg"
                alt="arrow"
                class="hidden md:block"
              />
            </div>
          </Button>
        </div>
      </div>
      <img
        src="/images/rekafin/banner-cta/home/desktop-left.webp"
        alt="dashboard"
        class="md:block hidden absolute top-7 xl:top-3 -left-[200px] xl:left-[-366px] w-[200px] lg:w-[250px] xl:w-[314px]"
      />
    </div>

    <!-- Mobile -->
    <img
      src="/images/rekafin/banner-cta/home/mobile-new.webp"
      alt="dashboard"
      class="w-full max-w-[425px] mx-auto mt-4 md:hidden"
    />
    <!-- Desktop -->
    <img
      src="/images/rekafin/banner-cta/home/desktop-new.webp"
      alt="dashboard"
      class="md:block hidden absolute bottom-0 right-0 w-[250px] lg:w-[350px] xl:w-[436px]"
    />
  </div>
</template>

<script>
import Button from '~/components/atoms/Button.vue';

export default {
  components: {
    Button,
  },
  methods: {
    goToPDP() {
      this.$router.push('/provider/rekafin');
    },
  },
};
</script>
<style scoped>
@media (min-width: 768px) {
  .background__gradient {
    background: linear-gradient(
      94.56deg,
      #c0cfff -11.51%,
      #d2feff 44.24%,
      #56d8f6 100%
    );
    border-radius: 10px;
  }
}

@media (max-width: 768px) {
  .background__gradient {
    background: linear-gradient(
      94.56deg,
      #c0cfff -11.51%,
      #d2feff 44.24%,
      #56d8f6 100%
    );
  }
}
.background__gradient span {
  font-weight: 600;
}
</style>
