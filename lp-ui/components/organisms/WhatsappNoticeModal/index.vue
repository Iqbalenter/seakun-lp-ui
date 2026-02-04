<template>
  <Modal
    :is-show="isShowInfoModal"
    size="xl:w-auto"
    @onClose="isShowInfoModal = false"
  >
    <div
      class="xl:max-w-[384px] mx-auto flex flex-col justify-center items-center mt-2 tn:px-4 xl:px-0"
    >
      <div
        class="notice-header w-full mb-2 flex flex-col justify-center items-center"
      >
        <img
          src="/images/illustration-whatsapp-notice.svg"
          class="tn:w-6/12 md:w-1/3 xl:w-6/12"
        />
        <h1 class="text-xl font-bold mt-4 text-center">Info Penting</h1>
      </div>
      <p class="font-light mb-2">
        Kepada pengguna Seakun, per-tanggal 8 Agustus 2021, WhatsApp Seakun.id
        yg sebelumnya ({{getSeakunContact.wa}}) mengalami kendala.
      </p>

      <b
        >segala proses pembayaran maupun pengaduan harap diinfokan ke nomor
        whatsapp berikut
        <a
          :href="`${getSeakunContact.waLink}`"
          class="text-primary"
          >{{getSeakunContact.wa}}</a
        >
      </b>
    </div>
  </Modal>
</template>

<script>
import Modal from '~/components/atoms/Modal.vue';
import { mapGetters,mapActions } from 'vuex';
export default {
  components: {
    Modal,
  },
  data() {
    return {
      isShowInfoModal: true,
    };
  },
  computed:{
    ...mapGetters({ getSeakunContact: 'getSeakunContact' }),
  },
  mounted(){
    this.fetchSeakunContact();
  },
  methods:{
    ...mapActions({ fetchSeakunContact : 'fetchSeakunContact' }),
  }
};
</script>

<style></style>
