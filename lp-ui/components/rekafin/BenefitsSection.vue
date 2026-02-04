<template>
  <BaseSection
    class-wrapper="bg-[#EBF9FC]"
    title="Kenapa Harus Rekafin?"
    id="benefit-section"
    description="Berikut ini keuntungan yang akan kamu dapatkan apabila menggunakan Rekafin."
  >
    <div class="grid lg:grid-cols-3 lg:gap-5 mt-7 lg:mt-[52px] lg:items-start">
      <div class="order-1 lg:order-2">
        <img
          src="/images/rekafin/benefits/illustration-new.webp"
          alt="illustration"
          class="w-[200px] md:w-[270px] lg:w-[300px] xl:w-[350px] mx-auto"
        />
      </div>
      <div
        class="order-2 lg:order-1 space-y-4 lg:space-y-6 mt-7 lg:mt-0 lg:flex lg:items-end lg:flex-col"
      >
        <section
          v-for="(feat, idx) in features.slice(0, 2)"
          :key="idx"
          class="flex items-start gap-3 bg-white rounded-[6px] px-4 py-3 lg:w-[248px] xl:w-[268px] lg:h-[110px] xl:h-[116px]"
        >
          <img
            src="/images/rekafin/benefits/feature-icon.svg"
            alt="feature"
            class="w-[21px] mt-1"
          />
          <div>
            <p class="text-sm font-semibold leading-[165%] tracking-normal">
              {{ feat.name }}
            </p>
            <p class="text-xs leading-5 tracking-normal">{{ feat.desc }}</p>
          </div>
        </section>
      </div>
      <div class="order-3 lg:order-3 space-y-4 lg:space-y-6 mt-4 lg:mt-0">
        <section
          v-for="(feat, idx) in features.slice(2, 4)"
          :key="idx"
          class="flex items-start gap-3 bg-white rounded-[6px] px-4 py-3 lg:w-[248px] xl:w-[268px] lg:h-[110px] xl:h-[116px]"
        >
          <img
            src="/images/rekafin/benefits/feature-icon.svg"
            alt="feature"
            class="w-[21px] mt-1"
          />
          <div>
            <p class="text-sm font-semibold leading-[165%] tracking-normal">
              {{ feat.name }}
            </p>
            <p class="text-xs leading-5 tracking-normal">{{ feat.desc }}</p>
          </div>
        </section>
      </div>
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
      features: [
        {
          name: 'Input via Chat WhatsApp',
          desc:
            'Catat pengeluaran & pemasukan langsung dari chat. Gak perlu buka aplikasi.',
        },
        {
          name: 'Update Realtime',
          desc: 'Pencatatan keuangan terekap secara realtime',
        },
        {
          name: 'Berbasis AI',
          desc:
            'Proses pencatatan keuangan lebih mudah tanpa perintah baku karena berbasis AI',
        },
        {
          name: 'Fitur Analisa Lengkap',
          desc:
            'Dilengkapi dengan dashboard dan spreadsheet dengan banyak fitur untuk analisa',
        },
      ],
    };
  },
};
</script>
