<template>
  <BaseSection
    title="Cara Penggunaan"
    id="how-to-use"
    description="Berikut ini cara penggunaan Rekafin dalam pengelolaan keuanganmu."
  >
    <div
      class="flex flex-col md:flex-row md:flex-wrap md:justify-center gap-5 md:gap-10 lg:gap-x-14 lg:gap-y-11 xl:gap-x-[64px] xl:gap-y-[52px] mt-7 lg:mt-11 xl:mt-[52px]"
    >
      <section
        v-for="(item, idx) in howToUse"
        :key="idx"
        class="flex gap-3 lg:gap-4 items-center md:max-w-[320px] lg:max-w-[400px] xl:max-w-[492px]"
      >
        <img
          :src="`/images/rekafin/how-to-use/${item.id}.webp`"
          :alt="item.step"
          class="w-[100px] lg:w-[110px] xl:w-[130px] object-contain"
        />
        <div class="tracking-normal">
          <p class="text-sm lg:text-base font-semibold leading-[165%]">
            {{ item.step }}
          </p>
          <p class="leading-5 text-xs lg:text-sm xl:text-base">
            {{ item.description }}
          </p>
        </div>
      </section>
    </div>
  </BaseSection>
</template>

<script>
import BaseSection from './BaseSection.vue';
export default {
  components: {
    BaseSection,
  },
  data() {
    return {
      originalSteps: [
        {
          id: 1,
          step: 'Langganan & Bayar',
          description: 'Pilih plan berlangganan dan lakukan pembayaran',
        },
        {
          id: 2,
          step: 'Aktivasi Tool Rekafin',
          description:
            'Admin kami akan mengaktifasi tool buat kamu dan detail penggunaan',
        },
        {
          id: 3,
          step: 'Input Lewat Whatsapp',
          description:
            'Kirim catatan pengeluaran/pemasukan via Whatsapp ke nomor yang ditentukan. Contoh: Makan ayam penyet 20 K.',
        },
        {
          id: 4,
          step: 'Lihat Rekapan',
          description:
            'Rekapan pencatatan keuangan kamu tersedia di spreadsheet dan dashboard yang kami sediakan',
        },
      ],
      howToUse: [],
    };
  },
  mounted() {
    this.updateSteps();
    window.addEventListener('resize', this.updateSteps);
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.updateSteps);
  },
  methods: {
    updateSteps() {
      const width = window.innerWidth;
      const steps = [...this.originalSteps];

      if (width >= 768) {
        const item = steps.splice(1, 1)[0];
        steps.splice(2, 0, item);
      }

      this.howToUse = steps;
    },
  },
};
</script>
