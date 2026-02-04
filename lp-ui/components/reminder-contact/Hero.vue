<template>
  <div
    class="pt-[100px] md:pt-[120px] lg:pt-[142px] xl:pt-[152px] font-proxima bg-[#ECFFFB] pb-[45px] md:pb-0"
  >
    <div class="container flex flex-col md:flex-row-reverse md:justify-between">
      <img
        src="/images/reminder-contact/hero/mobile.webp"
        alt="hero"
        class="w-full max-w-[320px] mx-auto md:hidden"
      />
      <img
        src="/images/reminder-contact/hero/desktop.webp"
        alt="hero"
        class="hidden md:block w-[350px] lg:w-[410px]"
      />
      <div class="text-center md:text-left">
        <AlertLabel class="mx-auto md:mx-0" />
        <p
          class="text-lg md:text-[24px] font-semibold leading-7 md:leading-8 tracking-normal mt-2 md:mt-3 lg:mt-4"
        >
          Perubahan Channel Reminder
        </p>
        <p class="text-xs md:text-sm lg:text-lg leading-[165%]">
          Mulai 6 Oktober, semua pengingat pembayaran
          <br class="hidden md:block" />
          Seakun hanya dikirim melalui aplikasi Seakun.
        </p>
        <Button
          variant="primary"
          add-class="mt-6  py-2 px-5 lg:px-6 text-sm lg:text-base md:font-semibold font-bold  w-full md:w-fit"
          @click="goToContactSection"
          >Cek Kontak Resmi Seakun</Button
        >
      </div>
    </div>
  </div>
</template>

<script>
import Button from '~/components/atoms/Button';
import AlertLabel from './AlertLabel.vue';
export default {
  components: {
    Button,
    AlertLabel,
  },
  methods: {
    goToContactSection() {
      const element = document.getElementById('contact');
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - 25;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    },
  },
};
</script>
