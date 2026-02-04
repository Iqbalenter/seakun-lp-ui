<template>
  <div>
    <!-- Mobile -->
    <div class="md:hidden text-xs ml-[26px] mb-1">
      <p>
        <span class="font-semibold text-[#069033] leading-[18px] tracking-[0%]"
          >Kategori Pemasukan:</span
        >
        {{ mobileCategory.income }}
      </p>
      <p>
        <span
          class="font-semibold text-[#ED525D] leading-[18px] tracking-[0%] mt-0.5"
          >Kategori Pengeluaran:</span
        >
        {{ mobileCategory.expenses }}
      </p>
    </div>
    <!-- Desktop -->
    <div class="hidden md:block text-sm font-semibold">
      <div
        class="flex items-center gap-1 justify-center cursor-pointer"
        @click="isShowCategory = !isShowCategory"
      >
        <p>{{ desktopCategory.label }}</p>
        <img
          :class="[isShowCategory ? '-rotate-180' : 'rotate-0']"
          src="/images/rekafin/icons/chevron.svg"
          alt="chevron"
          class="transition-all"
        />
      </div>
      <section
        class="font__desktop overflow-hidden transition-all ease-in-out"
        :class="[isShowCategory ? 'h-max pt-2' : 'h-0']"
      >
        <div>
          <p class="text-[#069033] font__desktop">Kategori Pemasukan:</p>
          <p class="font__desktop mt-1">
            {{ desktopCategory.income }}
          </p>
        </div>
        <div class="mt-2">
          <p class="text-[#ED525D] font__desktop">Kategori Pengeluaran:</p>
          <p class="font__desktop mt-1">
            {{ desktopCategory.expenses }}
          </p>
        </div>
      </section>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    selectedType: {
      type: String,
      default: '',
    },
  },
  data() {
    return {
      isShowCategory: false,
      mobile: {
        personal: {
          income: 'Gaji, Penjualan, Bagi Hasil, Pemasukan Lainnya.',
          expenses:
            'Kebutuhan Pokok, Kesehatan, Transportasi, Cicilan, Hiburan, Tagihan, Tabungan, Pendidikan, Pengeluaran Lainnya.',
        },
        UMKM: {
          income:
            'Penjualan, Komisi & Bagi Hasil, Return Investasi, Bunga Tabungan, Pendapatan Lainnya.',
          expenses:
            'Bahan Baku, Ongkos Kirim, Operasional Produksi, Operasional Kantor, Gaji, Bonus, Iklan, Endorse, Komisi Afiliasi, Transportasi, Sewa, Administrasi, Pajak, Pengeluaran Lainnya.',
        },
      },
      desktop: {
        personal: {
          label: '13 Kategori Personal',
          income: 'Gaji, Penjualan, Bagi Hasil, Pemasukan Lainnya.',
          expenses:
            'Kebutuhan Pokok, Kesehatan, Transportasi, Cicilan, Hiburan, Tagihan, Tabungan, Pendidikan, Pengeluaran Lainnya.',
        },
        UMKM: {
          label: '19 Kategori Bisnis',
          income:
            'Penjualan, Komisi & Bagi Hasil, Return Investasi, Bunga Tabungan, Pendapatan Lainnya.',
          expenses:
            'Bahan Baku, Ongkos Kirim, Operasional Produksi, Operasional Kantor, Gaji, Bonus, Iklan, Endorse, Komisi Afiliasi, Transportasi, Sewa, Administrasi, Pajak, Pengeluaran Lainnya.',
        },
      },
    };
  },
  computed: {
    isUMKM() {
      return this.selectedType === 'UMKM';
    },
    mobileCategory() {
      const { personal, UMKM } = this.mobile;
      return this.isUMKM ? UMKM : personal;
    },
    desktopCategory() {
      const { personal, UMKM } = this.desktop;

      return this.isUMKM ? UMKM : personal;
    },
  },
};
</script>
<style scoped>
.font__desktop {
  line-height: 16px;
  letter-spacing: -0.16px;
  vertical-align: middle;
}
</style>
