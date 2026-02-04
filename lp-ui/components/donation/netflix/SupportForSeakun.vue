<template>
  <div class="relative pb-20" id="netflix-donation-form">
    <div class="container pt-[64px] md:pt-[50px] lg:pt-12">
      <DonorsMobile :data="donationsList" class="md:hidden" />
      <header class="text-center md:text-left">
        <p class="font-semibold text-[20px] lg:text-2xl">
          Beri Dukungan Untuk Seakun
        </p>
        <p class="text-xs md:text-sm lg:text-base pt-1 lg:pt-2">
          Dukungan kamu sangat berarti untuk kami.
        </p>
      </header>
      <div class="flex gap-4 xl:gap-5 mt-5">
        <DonationForm class="w-full" />
        <DonorDesktop class="hidden md:block" :data="donationsList" />
      </div>
    </div>
    <Snackbar :data="dataForSnackbar" />
  </div>
</template>

<script>
import DonationCard from './DonationCard';
import MasterService from '~/services/MasterServices';
import DonorsMobile from './DonorsMobile';
import DonationForm from './DonationForm';
import DonorDesktop from './DonorsDekstop';
import Snackbar from '../snackbar/index.vue';

export default {
  components: {
    DonationCard,
    DonorsMobile,
    DonationForm,
    DonorDesktop,
    Snackbar,
  },
  data() {
    return {
      MasterService,
      donationsList: [],
      isFetchingDonations: false,
      dataForSnackbar: [],
      isFirstRender: true,
      netflixParams: { page: 1, limit: 10, donationType: 'nov2024', isDisplayed: '1' },
    };
  },
  mounted() {
    this.MasterService = new MasterService(this);
    this.getNetflixDonations();
    setInterval(() => {
      this.getNetflixDonations();
    }, 60000);
  },
  methods: {
    async getNetflixDonations() {
      try {
        this.isFetchingDonations = true;

        const netflixDonationRes = await this.MasterService.getDonations(
          this.netflixParams
        );
        const { data } = netflixDonationRes.data;
        this.donationsList = data
        // if ((this.isFirstRender && data.length < 50) || !data) {
        //   const allDonations = await this.getAllDonations();
        //   if (allDonations) {
        //     const uniqueDonations = allDonations.filter(
        //       (donation) => !data.some((item) => item.uid === donation.uid)
        //     );
        //     this.donationsList = [...data, ...uniqueDonations];
        //   }
        // }

        this.isFirstRender = false;

        const donationInStorage = localStorage.getItem('donationsList');

        if (this.donationsList && this.donationsList.length >= 8) {
          if (this.donationsList.length == 0) {
            this.donationsList = data.slice(0, 8);

            if (!donationInStorage) {
              this.dataForSnackbar = data.slice(0, 5);
              localStorage.setItem(
                'donationsList',
                JSON.stringify(data.slice(0, 5))
              );
            } else {
              const parseDonationsFromStorage = JSON.parse(donationInStorage);
              const isDifferentWithLocalStorage = newDonations.filter(
                (item1) =>
                  !parseDonationsFromStorage.some(
                    (item2) => item2.uid === item1.uid
                  )
              );
              if (
                isDifferentWithLocalStorage &&
                isDifferentWithLocalStorage.length > 0
              ) {
                this.dataForSnackbar = isDifferentWithLocalStorage;

                localStorage.setItem(
                  'donationsList',
                  JSON.stringify([
                    ...parseDonationsFromStorage,
                    ...isDifferentWithLocalStorage,
                  ])
                );
              }
            }

            return;
          }
          const newDonations = data.slice(0, 5);

          const uniqueNewDonations = newDonations.filter(
            (donation) =>
              !this.donationsList.some((item) => item.uid === donation.uid)
          );

          if (uniqueNewDonations.length > 0) {
            this.donationsList = [...uniqueNewDonations, ...this.donationsList];
            this.dataForSnackbar = uniqueNewDonations;

            const parseDonationsFromStorage = JSON.parse(donationInStorage);
            const isDifferentWithLocalStorage = uniqueNewDonations.filter(
              (item1) =>
                !parseDonationsFromStorage.some(
                  (item2) => item2.uid === item1.uid
                )
            );

            if (
              isDifferentWithLocalStorage &&
              isDifferentWithLocalStorage.length > 0
            ) {
              this.dataForSnackbar = isDifferentWithLocalStorage;

              localStorage.setItem(
                'donationsList',
                JSON.stringify([
                  ...parseDonationsFromStorage,
                  ...isDifferentWithLocalStorage,
                ])
              );
            }
          }

          if (this.dataForSnackbar.length == 0) {
            if (!donationInStorage) {
              this.dataForSnackbar = newDonations;

              localStorage.setItem(
                'donationsList',
                JSON.stringify(newDonations)
              );
            } else {
              const parseDonationsFromStorage = JSON.parse(donationInStorage);
              const isDifferentWithLocalStorage = newDonations.filter(
                (item1) =>
                  !parseDonationsFromStorage.some(
                    (item2) => item2.uid === item1.uid
                  )
              );

              if (
                isDifferentWithLocalStorage &&
                isDifferentWithLocalStorage.length > 0
              ) {
                this.dataForSnackbar = isDifferentWithLocalStorage;

                localStorage.setItem(
                  'donationsList',
                  JSON.stringify([
                    ...parseDonationsFromStorage,
                    ...isDifferentWithLocalStorage,
                  ])
                );
              }
            }
          }
        }
      } catch (error) {
        console.log('error', error);
      } finally {
        this.isFetchingDonations = false;
      }
    },
    async getAllDonations() {
      try {
        const params = { page: 1, limit: 10 };
        const donationRes = await this.MasterService.getDonations(params);
        const { data } = donationRes.data;
        if (data) {
          return data;
        }
      } catch (error) {
        console.log('error', error);
      }
    },
  },
};
</script>