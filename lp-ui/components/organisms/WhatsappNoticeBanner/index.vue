<template>
  <div class="whatsapp-banner container iner tn:mt-2 lg:pt-10 pt-10 -mb-16">
    <div
      class="bg-warning-seakun rounded-3xl md:flex md:flex-row tn:px-6 lg:px-16 py-6 items-center"
    >
      <div class="whatsapp-banner-img">
        <img
          class="tn:h-44 md:h-56 w-auto mx-auto"
          src="/images/illustration-whatsapp-banner.svg"
        />
      </div>
      <div class="whatsapp-banner-content flex-1 md:px-8">
        <h1
          class="text-3xl font-bold text-secondary tn:text-center md:text-left tn:my-2 md:my-4"
        >
          Info Penting
        </h1>
        <p class="font-bold mb-2 my-2">
          Kepada pengguna Seakun, per-tanggal 8 Agustus 2021, WhatsApp Seakun.id
          yg sebelumnya ({{getSeakunContact.wa}}) mengalami kendala.
        </p>

        <p class="font-light my-2">
          Segala proses pembayaran maupun pengaduan harap diinfokan ke whatsapp

          <a :href="whatsappLink" class="text-blue-500" target="_blank">{{
            getSeakunContact.wa
          }}</a>
        </p>
      </div>
    </div>
  </div>
</template>

<script>
import { contact } from '~/constants/contact';
import { formatToWhatsApp } from '~/helpers/utils';
import { mapGetters,mapActions } from 'vuex';

export default {
  data() {
    return {
      contact,
    };
  },
  computed: {
    ...mapGetters({ getSeakunContact: 'getSeakunContact' }),
    whatsappLink() {
      const { phoneNumber } = this.contact;
      if (phoneNumber) {
        return `${this.getSeakunContact.waLink}`;
      }
    },
  },
  mounted(){
    this.fetchSeakunContact();
  },
  methods: {
    ...mapActions({ fetchSeakunContact : 'fetchSeakunContact' }),
    formatToWhatsApp,
  },
};
</script>

<style></style>
