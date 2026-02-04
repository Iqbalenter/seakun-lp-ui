<template>
  <div class="mt-4">
    <p class="text-base font-medium">Benefit</p>
    <div class="space-y-2 mt-3">
      <section
        v-for="(item, index) in benefits"
        :key="index"
        class="flex gap-2 items-start"
      >
        <img
          src="/images/payment/rekafin-overview/cheked.svg"
          alt="available"
        />
        <p
          class="text-sm leading-5 tracking-normal"
          v-html="formatBold(item)"
        />
      </section>
    </div>
  </div>
</template>

<script>
import { formatBold } from '~/helpers/utils.js';
export default {
  data() {
    return {
      benefits: [
        'Rekap transaksi harian *lewat WhatsApp berbasis AI.*',
        'Rekap keuangan dengan *upload foto bill/kwitansi.*',
        'Kelola keuangan personal/bisnis dengan banyak nomor WhatsApp sekaligus.',
        'Pantau arus kas melalui dasboard yang ringkas dan informatif.',
        'Lihat ringkasan cashflow dalam bentuk tabel maupun grafik visual yang interaktif.',
        'Analisis cashflow personal/bisnis untuk memahami kebiasaan finansialmu.',
        'Ekspor data ke *file Excel atau CSV* untuk laporan keuangan bisnis.',
      ],
    };
  },
  methods: {
    formatBold,
  },
};
</script>
