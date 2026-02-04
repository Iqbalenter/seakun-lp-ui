<template>
  <Modal :is-show="showModal" @onClose="onClose" size="xl:w-1/3">
    <template v-slot:header>
      <div class="font-bold text-lg">
        Halo, nampaknya kamu masuk daftar-hitam dari layanan Seakun
      </div>
    </template>
    <div>
      <p>
        Di Seakun, kami selalu berupaya untuk menciptakan layanan yang
        transparan bagi setiap pengguna. Sehingga kami mengharapkan setiap
        pengguna yang menggunakan layanan Seakun juga dapat menghargai,
        bertutur-kata yang baik, bertanggungjawab, serta berkomitmen dengan
        rules yang kami tetapkan. Silakan baca kembali
        <a
          href="https://seakun.id/terms-of-use"
          target="_blank"
          rel="noopener noreferrer"
          class="text-blue-500"
          >syarat & ketentuan</a
        >
        berlangganan di Seakun.
      </p>
      <br />
      <p>
        Jika kamu tetap ingin berlangganan di Seakun, pastikan untuk mengikuti
        syarat yang berlaku dan hubungi admin kami melalui Whatsapp
        <a class="text-blue-500" :href="whatsappLink" target="_blank">{{
          contact.phoneNumber
        }}</a>
      </p>
    </div>
  </Modal>
</template>

<script>
import Modal from '~/components/atoms/Modal.vue';
import { contact } from '~/constants/contact';
import { formatToWhatsApp } from '~/helpers/utils';

export default {
  components: {
    Modal,
  },
  props: {
    showModal: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      contact,
    };
  },
  computed: {
    whatsappLink() {
      const { phoneNumber } = this.contact;
      if (phoneNumber) {
        const formatNumber = this.formatToWhatsApp(phoneNumber);
        return `https://api.whatsapp.com/send?phone=${formatNumber}`;
      }
    },
  },
  methods: {
    formatToWhatsApp,
    onClose() {
      this.$emit('onClose');
    },
  },
};
</script>

<style></style>
