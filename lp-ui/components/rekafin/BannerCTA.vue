<template>
  <div class="font-proxima mt-[88px] md:mt-[100px] half__bg">
    <main class="container">
      <div
        class="background__gradient w-full px-[19px] md:px-6 lg:px-10 pb-[23px] md:pb-[22px] lg:pb-[46px] pt-[120px] md:pt-[22px] lg:pt-[38px] relative"
      >
        <img
          src="/images/rekafin/banner-cta/mobile-new.webp"
          alt="dashboard"
          class="w-[294px] absolute -top-[80px] right-1/2 translate-x-1/2 md:hidden"
        />
        <img
          src="/images/rekafin/banner-cta/desktop-new.webp"
          alt="dashboard"
          class="hidden md:block absolute -bottom-[6px] lg:-bottom-[10px] w-[380px] lg:w-[511px] right-0"
        />
        <div class="md:max-w-[300px] lg:max-w-[450px] 2xl:max-w-[535px]">
          <p class="text-sm lg:text-base tracking-normal leading-[22px]">
            Dengan berlangganan <span>produk Rekafin</span>, berarti kamu
            <span>berkontribusi langsung</span> dalam membantu Seakun agar terus
            <span>tumbuh</span> dan <span>bertahan</span>untuk memberikan
            <span>pelayanan terbaik</span> buat kamu, semua pengguna Seakun dan
            <span>masyarakat Indonesia.</span>
          </p>
          <Button
            label="Berlangganan Sekarang"
            variant="primary"
            class="py-[10px] w-full mt-3 !font-medium leading-5 md:max-w-[180px] lg:max-w-[212px]"
            @click="goToPDP"
          />
        </div>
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
  methods: {
    goToPDP() {
      this.$router.push('/provider?name=rekafin');
    },
  },
};
</script>
<style scoped>
@media (min-width: 768px) {
  .background__gradient {
    background-image: linear-gradient(to right, #a6ffed, #a4f6f7, #a6ffed);
    border-radius: 10px;
  }
  .half__bg {
    background: linear-gradient(to bottom, white 30%, #ebf9fc 30%);
  }
}

@media (max-width: 768px) {
  .background__gradient {
    background-image: linear-gradient(to bottom, #a6ffed, #a4f6f7, #a6ffed);
    border: 1px solid #92f0e5;
    border-radius: 10px;
  }
  .half__bg {
    background: linear-gradient(to bottom, white 50%, #ebf9fc 50%);
  }
}

.background__gradient span {
  font-weight: 600;
}
</style>
