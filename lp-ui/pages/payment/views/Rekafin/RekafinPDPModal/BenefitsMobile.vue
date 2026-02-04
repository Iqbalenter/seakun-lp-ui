<template>
  <div class="mt-6">
    <div class="flex gap-6">
      <section
        v-for="(menu, index) in menus"
        :key="index"
        class="text-sm cursor-pointer"
        @click="onSelectMenu(menu)"
      >
        <p :class="{ 'text-primary font-semibold': menu === selectedMenu }">
          {{ menu }}
        </p>
      </section>
    </div>
    <div
      class="h-[1px] w-full relative bg-[#08A08133] rounded-[30px] mt-[6px] mb-4"
    >
      <div
        class="h-[2px] bg-primary rounded-[30px] transition-all ease-in-out duration-300"
        :class="[
          selectedMenu === 'Benefit' ? 'w-12' : 'w-[108px] translate-x-[70px]',
        ]"
      ></div>
    </div>
    <template v-if="selectedMenu === menus[0]">
      <div class="space-y-1">
        <section
          v-for="(benefit, index) in benefits"
          :key="index"
          class="flex items-start gap-2"
        >
          <img
            src="/images/payment/rekafin-overview/cheked.svg"
            alt="available"
          />
          <p class="text-sm leading-5" v-html="formatBold(benefit)" />
        </section>
      </div>
    </template>
    <template v-else> <HowToUse /> </template>
  </div>
</template>

<script>
import { formatBold } from '~/helpers/utils.js';
import HowToUse from './HowToUse.vue';
export default {
  components: {
    HowToUse,
  },
  data() {
    return {
      menus: ['Benefit', 'Cara Penggunaan'],
      selectedMenu: 'Benefit',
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
    onSelectMenu(menu) {
      this.selectedMenu = menu;
    },
  },
};
</script>
