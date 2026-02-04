<template>
  <BaseSection
    id="faq-section"
    title="Frequently Asked Question"
    description="Berikut ini beberapa pertanyaan yang sering ditanyakan."
  >
    <div class="relative mt-5 md:mt-8 lg:mt-11">
      <img
        src="/images/rekafin/faq/wallet-left.svg"
        alt="wallet"
        class="absolute left-0 top-0 hidden lg:block"
        loading="lazy"
      />
      <img
        src="/images/rekafin/faq/wallet-right.svg"
        alt="wallet"
        class="absolute right-0 top-[200px] hidden lg:block"
        loading="lazy"
      />

      <div
        class="space-y-3 md:space-y-4 mx-auto md:max-w-[600px] lg:max-w-[752px]"
      >
        <AccordionNew
          v-for="(item, index) in faqData"
          :key="index"
          :question="item.question"
          :answer="item.answer"
        />
      </div>
    </div>
  </BaseSection>
</template>

<script>
import BaseSection from './BaseSection.vue';
import AccordionNew from '../atoms/AccordionNew.vue';
export default {
  components: {
    BaseSection,
    AccordionNew,
  },
  data() {
    return {
      faqData: [
        {
          question: 'Apa itu Rekafin?',
          answer:
            'Rekafin adalah tool berbasis AI yang memudahkan kamu mencatat dan mengelola keuangan langsung lewat WhatsApp, terhubung otomatis dengan dashboard pintar untuk memantau semua pemasukan dan pengeluaranmu.',
        },
        {
          question:
            'Bagaimana mencatat keuangan saya dengan menggunakan Rekafin?',
          answer:
            'Kamu dapat mencatat dengan mengetik transaksi keuanganmu di WhatsApp, lalu sistem kami akan otomatis menyimpannya.',
        },
        {
          question:
            'Apakah ada format baku yang harus saya input agar proses pencatatan berjalan baik tanpa error?',
          answer:
            'Tidak ada format baku, karena menggunakan AI, apapun yang kamu input akan dianalisa oleh AI dan dicatat kedalam dashboard/spreadsheet kamu. Contoh input: Makan siang 25 K. Akan tercatat dengan deskripsi: Makan siang Rp25,000.',
        },
        {
          question:
            'Apakah bisa menginput pencatatan dari banyak nomor Whatsapp?',
          answer:
            'Bisa, fitur ini tersedia di plan berlangganan khusus untuk UMKM dan Entreprise',
        },
        {
          question: 'Apakah saya bisa mengubah data di dashboard saya?',
          answer:
            'Tentu, kamu bisa merubah data, menghapus bahkan menambahkan data di dashboard kamu.',
        },
      ],
    };
  },
};
</script>
