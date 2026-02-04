<template>
  <BaseModal
    :is-show="isShow"
    :title="modalContent.title"
    @onClose="$emit('onClose')"
  >
    <div class="text-center">
      <div class="w-fit mx-auto" v-html="modalContent.desc" />
      <img
        v-if="modalContent.imgSrc"
        :src="modalContent.imgSrc"
        alt="mission-completed"
        class="mx-auto mt-5"
        :class="modalContent.imgStyle"
      />
    </div>
    <Button
      label="Lihat Kode Undian"
      @click="$emit('onClose')"
      class="max-w-[280px] md:max-w-[320px] lg:max-w-[400px] xl:max-w-[466px] m-auto mt-5"
    />
  </BaseModal>
</template>

<script>
import BaseModal from './BaseModal.vue';
import Button from '../base/Button.vue';
export default {
  components: {
    BaseModal,
    Button,
  },
  props: {
    missionNumber: {
      type: Number,
      default: 0,
    },
    isShow: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    modalContent() {
      const { missionNumber } = this;
      let content = {
        title: '',
        desc: '',
        imgSrc: '',
        imgStyle: '',
      };
      switch (missionNumber) {
        case 11:
          content.title = 'Selamat';
          content.desc = `Petunjuk awal berhasil diakses.
          <br class="xl:hidden"/>
          Lanjutkan misi investigasi selanjutnya!`;
          content.imgSrc = this.missionImage(missionNumber);
          content.imgStyle = 'w-[200px] md:w-[229px]';
          break;
        case 12:
          content.title = 'Selamat';
          content.desc =
            'Ulasan kamu tercatat. Suara kamu penting dalam penyelesaian kasus ini.';
          content.imgSrc = this.missionImage(missionNumber);
          content.imgStyle = 'w-[200px] md:w-[252px]';
          break;
        case 13:
          content.title = 'Kamu Menangkapnya!';
          content.desc =
            'Kamu berhasil menyusup! Petunjuk tambahan sudah di tanganmu.';
          content.imgSrc = this.missionImage(missionNumber);
          content.imgStyle = 'w-[194px] md:w-[208px]';
          break;
        case 14:
          content.title = 'Kamu menangkapnya!';
          content.desc =
            '<p class="px-4 md:px-0">Bayangan itu bukan ilusi. Kamu adalah saksi mata. <br class="hidden md:block"/> Dan mungkin… langkah kita menuju Minsea kini tinggal selangkah lagi.</p>';
          content.imgSrc = this.missionImage(missionNumber);
          content.imgStyle = 'w-[194px] lg:w-[208px]';
          break;
        case 15:
          content.title = 'Selamat';
          content.desc = `<p class="px-1 md:px-5 lg:px-2">Kamu menemukan dokumen penting yang menunjukkan kedekatanmu dengan Minsea.  Di dalamnya… ada jejak digital yang bisa menuntunmu ke langkah berikutnya.</p>`;
          content.imgSrc = this.missionImage(missionNumber);
          content.imgStyle = 'w-[197px]';
          break;

        default:
          break;
      }
      return content;
    },
  },
  methods: {
    missionImage(number) {
      return `/images/campaign/modal/mission-completed/${number}.webp`;
    },
  },
};
</script>
