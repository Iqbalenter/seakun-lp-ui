<template>
  <div>
    <p class="mt-3 lg:mb-4 mb-1 text-sm lg:text-lg leading-5 font-semibold">
      Benefit yang akan kamu dapatkan:
    </p>
    <div class="mt-2 space-y-2">
      <section
        v-for="(item, index) in benefits"
        :key="index"
        class="text-sm leading-5 tracking-normal flex gap-2 items-start"
      >
        <img
          src="/images/payment/rekafin-overview/cheked.svg"
          alt="available"
        />
        <p v-html="formatBold(item)" />
      </section>
    </div>
    <div class="p-4 bg-[#B9ECF5] rounded-[10px] mt-6 lg:mt-5">
      <p
        class="text-sm lg:text-lg font-semibold tracking-normal leading-5 mb-1"
      >
        Next Development
      </p>
      <p class="text-sm text-justify tracking-normal leading-6">
        Kedepannya Rekafin akan menyediakan pembayaran tagihan listrik,
        internet, air, bpjs, pembelian paket/pulsa, hingga topup ewallet dan
        game bisa dilakukan via WhatsApp dan berbasis AI. Rekafin juga akan
        menyediakan metode pembayaran QRIS, Virtual Account Bank atau metode
        pembayaran lainnya yang bisa direquest via WhatsApp.
      </p>
    </div>
    <p class="text-sm text-justify tracking-normal leading-6 mt-4">
      Bantu kami untuk menjadikan Rekafin sebagai Super Chat App pertama di
      Indonesia. Dengan berlangganan Rekafin, kamu menjadi bagian dari
      perjalanan Rekafin & Seakun Group ini.
    </p>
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
