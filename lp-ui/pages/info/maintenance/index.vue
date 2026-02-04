<template>
  <div class="container tn:pt-8 md:pt-8 tn:pb-4 md:pb-6">
    <img
      class="tn:w-[250px] md:w-[400px] mx-auto"
      src="/images/maintenance/maintenance.png"
      alt="under maintenance"
    />
    <div class="mx-auto md:w-[545px] text-center tn:px-4">
      <h1
        class="font-bold tn:text-2xl text-center lg:text-[40px] tn:mt-10 tn:mb-4 md:mb-6"
      >
        Under Maintenance
      </h1>
      <p class="md:text-[20px] text-[#2d2d2d] opacity-80">
        Maaf kepada seluruh pengguna Seakun.id, sedang dilakukan proses
        pemeliharaan.
      </p>
      <br />
      <p class="md:text-[20px] text-[#2d2d2d] opacity-80">
        <span v-if="activeUntil"> Kembali aktif lagi {{ activeUntil }}. </span
        >See you!
      </p>
      <a
        class="w-full"
        target="_blank"
        href="https://api.whatsapp.com/send?phone=6282124852235"
      >
        <Button
          class="mt-4 w-full !py-4"
          variant="secondary"
          label="Hubungi admin via whatsapp"
        />
      </a>
    </div>
  </div>
</template>

<script>
import Button from '~/components/atoms/Button';
import moment from 'moment';
import MasterService from '~/services/MasterServices.js';

export default {
  layout: 'new',
  components: {
    Button,
  },
  data() {
    return {
      MasterService,
      params: {
        platform: 'main',
      },
      activeUntil: null,
    };
  },
  mounted() {
    this.MasterService = new MasterService(this);
    this.fetchMaintenanceStatus();
  },
  methods: {
    moment,
    async fetchMaintenanceStatus() {
      try {
        const MasterServices = new MasterService(this);
        const response = await MasterServices.getMaintenanceStatus(this.params);
        if (
          response.data &&
          response.data.meta &&
          response.data.meta.status === 503
        ) {
          this.activeUntil = moment
            .unix(response.data.meta.message)
            .locale('id')
            .format('dddd, DD MMMM YYYY [pukul] HH.mm [WIB]');
        } else {
          this.$router.push('/');
        }
      } catch (error) {
        console.error('Error fetching status:', error);
      }
    },
  },
};
</script>

<style></style>
