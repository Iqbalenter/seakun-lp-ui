<template>
  <div>
    <header>
      <p class="text-2xl font-semibold">Frequently Asked Question</p>
      <p class="text-base mt-2">
        Berikut ini pertanyaan yang sering ditanyakan.
      </p>
    </header>
    <div class="mt-4 sm:mt-5 md:mt-6 space-y-4">
      <Accordion
        v-for="item in dataFaq"
        :key="item.id"
        :data="item"
        theme="light"
      />
    </div>
  </div>
</template>

<script>
import Accordion from '~/components/shared/Accordion.vue';

export default {
  components: {
    Accordion,
  },
  data() {
    return {
      dataFaq: [
        {
          id: 1,
          question: 'Apakah layanan patungan Netflix akan diprovide lagi?',
          answer:
            'Untuk beberapa waktu ini, layanan patungan Netflix di Seakun belum dapat kami sediakan. Kami memerlukan waktu untuk bangkit, menata keuangan, dan mengoptimalkan kembali operasional. Setelah situasi kembali stabil, kami akan melakukan riset dan pengembangan lebih lanjut untuk menentukan apakah layanan patungan Netflix dapat kami hadirkan.',
          isShow: false,
        },
        {
          id: 2,
          question:
            'Apakah grup Netflix yang sedang berjalan normal dan tidak terkendala akan ditutup juga?',
          answer:
            'Kami tetap mengupayakan untuk mempertahankan grup-grup yang masih berjalan dengan normal. Namun, kami tidak dapat menjamin bahwa grup tersebut sepenuhnya bebas dari gangguan yang mungkin timbul akibat penyedia layanan.',
          isShow: false,
        },
        {
          id: 3,
          question: 'Apakah layanan patungan provider lain akan ditutup juga?',
          answer:
            'Untuk saat ini kami tetap mengupayakan yang terbaik untuk layanan patungan provider lain yang masih berjalan. Berikan dukungan dan doa agar kami tetap mampu mempertahankan operasional kami agar tidak berdampak pada layanan patungan provider lain.',
          isShow: false,
        },
        {
          id: 4,
          question:
            'Mengapa layanan patungan Netflix di Seakun ditutup, tapi beberapa slot masih dibuka?',
          answer:
            'Karena ada beberapa Sekawan yang berhenti berlangganan di beberapa grup Netflix lain yang aktif dan tidak terdampak, maka slot akan dibuka secara berkala. Namun kami tidak akan membuka grup patungan baru karena sangat berpotensi untuk kembali merugi.',
          isShow: false,
        },
      ],
    };
  },
};
</script>
