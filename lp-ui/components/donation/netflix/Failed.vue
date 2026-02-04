<template>
  <div class="container pt-[60px] md:pt-[70px] lg:pt-[84px]">
    <div class="mt-0 md:mt-8 lg:mt-11 mb-8 md:mb-10 lg:mb-11">
      <div class="w-full max-w-[662px] mx-auto">
        <div class="bg-[#E2FCF6] rounded-xl mx-auto px-[14px] py-9">
          <img
            src="/images/donation/netflix-failed.webp"
            alt="illustration"
            class="w-[183px] mx-auto"
          />
          <div class="text-center text-sm font-medium leading-5 mx-auto">
            <p
              class="mt-8 text-primary font-bold text-[20px] lg:text-2xl tracking-[1%]"
            >
              Pembayaran Gagal
            </p>
            <p class="mt-2">
              Mohon maaf pembayaran gagal. Silakan coba lagi untuk melakukan
              pembayaran.
            </p>
          </div>
        </div>
        <Button
          label="Kirim Ulang Donasi"
          :isLoading="isLoading"
          addClass="text-white !text-base font-bold bg-primary w-full h-11 mt-[30px] sm:mt-10  sm:h-[56px]"
          @click="onRetry"
        />
      </div>
    </div>
  </div>
</template>
<script>
import Button from '~/components/atoms/Button.vue';
import MasterService from '~/services/MasterServices';
export default {
  components: {
    Button,
  },
  data() {
    return {
      MasterService,
      isLoading: false,
    };
  },
  computed: {
    donationUid() {
      return this.$route.params.donation_uid;
    },
  },
  mounted() {
    this.MasterService = new MasterService(this);
  },
  methods: {
    async onRetry() {
      this.isLoading = true;
      try {
        const { MasterService } = this;
        let i = 0;
        while (i < 3) {
          const response = await MasterService.retryNetflixDonation(
            this.donationUid
          );
          if (response.status == 200) {
            const { data } = response.data;

            window.location.href = data.redirectURL;
            i = 3;
            break;
          } else i++;
        }
      } catch (error) {
        this.$alert.show({
          status: 'error',
          message: 'Terjadi kesalahan. Silakan coba beberapa saat lagi',
        });
        console.log(error);
      }
      this.isLoading = false;
    },
  },
};
</script>
