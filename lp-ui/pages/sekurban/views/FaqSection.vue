<template>
  <div class="bg-[#200647] pt-8 md:pt-0">
    <div id="faq-sekurban" class="container-sekurban-new py-3 md:py-3">
          <img
            class="md:hidden h-[70px] absolute"
            src="/images/sekurban-new/star-1.webp"
            alt="background"
          />
          <img
            class="md:hidden h-[20px] absolute right-10"
            src="/images/sekurban-new/star-2.webp"
            alt="background"
          />
      <div class="text-center pt-14 md:pt-0">
        <h1
          class="text-white text-xl md:text-2xl lg:text-3xl font-bold mb-2 md:mb-5"
        >
          Frequently Asked Question
        </h1>
        <p
          class="text-white mb-5 md:mb-5 text-sm md:text-sm font-normal leading-5 md:leading-[22px]"
        >
          Berikut ini pertanyaan-pertanyaan yang sering ditanyakan pada Program
          Patungan Kurban yang diadakan oleh
          <span class="font-bold">Seakun</span> dan
          <span class="font-bold">Kitabisa</span>.
        </p>
      </div>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-3 lg:gap-8 items-center">
        <Accordion
          v-for="(faq, id) in dataFaq"
          :key="id"
          :is-show-answer="faq.isShow"
          :title="faq.question"
          :answer="faq"
          @toggleShow="toggleShow"
          class="w-full h-full"
          classHeader="bg-white/20 "
          classQuestion="!text-white"
          classAnswer="!bg-[#330072]"
        />
      </div>
    </div>
    <img
      class="md:hidden h-auto w-full"
      src="/images/sekurban-new/mobile-mosque.webp"
      alt="background"
    />
    <img
      class="hidden md:block h-auto w-full"
      src="/images/sekurban-new/desktop-mosque.webp"
      alt="background"
    />
  </div>
</template>

<script>
import Accordion from '~/components/atoms/Accordion.vue';
export default {
  data() {
    return {
      dataFaq: [
        {
          id: 1,
          question:
            'Bagaimana flow dalam mengikuti program Patungan Kurban ini?',
          answer:
            'Detail flow dapat dilihat di link berikut <a class="text-[#00B5D4] font-semibold" href="#order-flow-sekurban">flow Program Patungan Kurban</a>',
          isShow: false,
        },
        {
          id: 2,
          question: 'Apakah harus menunggu peserta kurban lain?',
          answer:
            'Tidak, kamu bisa langsung melakukan pembayaran dan setelah itu resmi terdaftar sebagai peserta kurban dalam program ini',
          isShow: false,
        },
        {
          id: 3,
          question:
            'Jika dalam 1 grup Patungan Kurban sapi belum terisi full sampai hari H, apakah biaya akan di refund?',
          answer:
            'Tidak, apabila grup belum full sampai mendekati hari H, maka jenis hewan kurban akan diganti menjadi kurban kambing',
          isShow: false,
        },
        {
          id: 4,
          question:
            'Apa yang saya dapatkan jika mengikuti Program Patungan Kurban ini?',
          answer:
            'Kamu mendapatkan sertifikat telah mengikuti program ini, mendapatkan dokumentasi seluruh proses kurban dan Insya Allah akan mendapatkan pahala yang sangat besar dari Allah SWT',
          isShow: false,
        },
        {
          id: 5,
          question:
            'Apakah saya akan mendapatkan jatah daging dari hewan yang dikurbankan jika mengikuti program ini?',
          answer:
            'Tidak, untuk memudahkan proses kurban, jatah daging akan ikut disedekahkan kepada mereka yang berhak menerima kurban',
          isShow: false,
        },
        {
          id: 6,
          question: 'Jenis sapi apa yang akan dikurbankan?',
          answer:
            'Untuk detail sapi yang akan dikurbankan pada program ini bisa dilihat pada link <a class=" text-[#00B5D4] font-semibold" href="#product-detail-sekurban">detail hewan kurban</a>',
          isShow: false,
        },
      ],
    };
  },
  components: {
    Accordion,
  },
  methods: {
    toggleShow(id) {
      this.dataFaq[id - 1].isShow = !this.dataFaq[id - 1].isShow;
    },
  },
};
</script>

<style></style>
