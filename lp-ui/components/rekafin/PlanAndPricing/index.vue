<template>
  <BaseSection
    title="Paket Berlangganan"
    id="plan-and-pricing"
    description="Berikut ini beragam pilihan paket berlangganan Rekafin yang bisa kamu gunakan sesuai kebutuhan."
  >
    <Menu
      :planType="planType"
      :selectedType="selectedType"
      @onSelectType="(val) => (selectedType = val)"
    />
    <template v-if="screenWidth !== 0">
      <FeatureListMobile
        v-if="screenWidth < 768"
        :features="features"
        :selectedType="selectedType"
      />
      <FeatureListDesktop
        v-else
        :features="features"
        :selectedType="selectedType"
      />
    </template>
  </BaseSection>
</template>

<script>
import BaseSection from '../BaseSection.vue';
import Menu from './Menu.vue';
import FeatureListMobile from './FeatureList/Mobile';
import FeatureListDesktop from './FeatureList/Desktop';
export default {
  components: {
    BaseSection,
    Menu,
    FeatureListMobile,
    FeatureListDesktop,
  },
  data() {
    return {
      planType: [
        {
          name: 'Personal',
        },
        {
          name: 'UMKM',
        },
        {
          name: 'Family'
        }
      ],
      selectedType: 'Personal',
      screenWidth: 0,
      features: [
        {
          slug: 'Personal',
          normalPrice: 45000,
          discountPrice: 25000,
          list: [
            {
              label: 'Digunakan untuk kebutuhan personal',
              labelDesktop: 'Digunakan untuk kebutuhan:',
              value: 'Personal',
              isAvailable: true,
            },
            {
              label: 'Pencatatan keuangan lewat Whatsapp berbasis AI',
              labelDesktop: 'Bisa catat/rekap lewat',
              value: 'Whatsapp',
              isAvailable: true,
            },
            {
              label: 'Jumlah akun 1',
              labelDesktop: 'Jumlah akun yang melakukan rekapan',
              value: '1',
              isAvailable: true,
            },
            {
              label: 'Pencatatan dalam bentuk teks dan gambar',
              labelDesktop: 'Kirim input pencatatan dalam bentuk',
              value: 'Teks dan gambar',
              isAvailable: true,
            },
            {
              label: 'Pilihan Kategori (13 kategori personal)',
              labelDesktop: 'Pilihan Kategori',
              value: 'category',
              isAvailable: true,
            },
            {
              label: 'Pilihan Langganan (1, 6, dan 12 bulan)',
              labelDesktop: 'Pilihan langganan',
              value: '1, 6, dan 12',
              isAvailable: true,
            },
            {
              label: 'Cek mutasi transaksi dari Whatsapp',
              labelDesktop: 'Cek mutasi transaksi dari Whatsapp',
              value: 'checked',
              isAvailable: true,
            },
            {
              label: 'Cek ringkasan/summary dari Whatsapp',
              labelDesktop: 'Cek ringkasan/summary dari Whatsapp',
              value: 'checked',
              isAvailable: true,
            },
            {
              label: 'Cek sisa saldo dari Whatsapp',
              labelDesktop: 'Cek sisa saldo dari Whatsapp',
              value: 'checked',
              isAvailable: true,
            },
            {
              label: 'Cari catatan transaksi di Whatsapp',
              labelDesktop: 'Cari catatan transaksi di Whatsapp',
              value: 'checked',
              isAvailable: true,
            },
            {
              label: 'Input struk/kwitansi tulisan tangan',
              labelDesktop: 'Input struk/kwitansi tulisan tangan',
              value: 'checked',
              isAvailable: true,
            },
            {
              label: 'Pencatatan realtime berbasis AI',
              labelDesktop: 'Pencatatan realtime berbasis AI',
              value: 'checked',
              isAvailable: true,
            },
            {
              label: 'Dashboard cashflow',
              labelDesktop: 'Dashboard cashflow',
              value: 'checked',
              isAvailable: true,
            },
            {
              label: 'Ringkasan cashflow (tabel)',
              labelDesktop: 'Ringkasan cashflow (tabel)',
              value: 'checked',
              isAvailable: true,
            },
            {
              label: 'Kirim banyak input catatan sekaligus',
              labelDesktop: 'Kirim banyak input catatan sekaligus*',
              value: 'checked',
              isAvailable: true,
            },
            {
              label: 'Export data ke file excel/csv',
              labelDesktop: 'Export data ke file excel/csv*',
              value: 'close',
              isAvailable: false,
            },
            {
              label: 'Privasi dan keamanan data terjamin',
              labelDesktop: 'Privasi dan keamanan data',
              value: 'Terjamin',
              isAvailable: true,
            },
          ],
        },
        {
          slug: 'UMKM',
          normalPrice: 169000,
          discountPrice: 89000,
          list: [
            {
              label: 'Digunakan untuk kebutuhan bisnis skala kecil.',
              labelDesktop: 'Digunakan untuk kebutuhan:',
              value: 'Bisnis skala kecil',
              isAvailable: true,
            },
            {
              label: 'Pencatatan keuangan lewat Whatsapp berbasis AI',
              labelDesktop: 'Bisa catat/rekap lewat',
              value: 'Whatsapp',
              isAvailable: true,
            },
            {
              label: 'Jumlah akun 2',
              labelDesktop: 'Jumlah akun yang melakukan rekapan',
              value: '3',
              isAvailable: true,
            },
            {
              label: 'Pencatatan dalam bentuk teks dan gambar dan pdf',
              labelDesktop: 'Kirim input pencatatan dalam bentuk',
              value: 'Teks, gambar dan pdf',
              isAvailable: true,
            },
            {
              label: 'Pilihan Kategori (19 kategori bisnis)',
              labelDesktop: 'Pilihan Kategori',
              value: 'category',
              isAvailable: true,
            },
            {
              label: 'Pilihan Langganan (1,3, 6, dan 12 bulan)',
              labelDesktop: 'Pilihan langganan',
              value: '1, 3, 6, dan 12',
              isAvailable: true,
            },
            {
              label: 'Cek mutasi transaksi dari Whatsapp',
              labelDesktop: 'Cek mutasi transaksi dari Whatsapp',
              value: 'checked',
              isAvailable: true,
            },
            {
              label: 'Cek ringkasan/summary dari Whatsapp',
              labelDesktop: 'Cek ringkasan/summary dari Whatsapp',
              value: 'checked',
              isAvailable: true,
            },
            {
              label: 'Cek sisa saldo dari Whatsapp',
              labelDesktop: 'Cek sisa saldo dari Whatsapp',
              value: 'checked',
              isAvailable: true,
            },
            {
              label: 'Cari catatan transaksi di Whatsapp',
              labelDesktop: 'Cari catatan transaksi di Whatsapp',
              value: 'checked',
              isAvailable: true,
            },
            {
              label: 'Input struk/kwitansi tulisan tangan',
              labelDesktop: 'Input struk/kwitansi tulisan tangan',
              value: 'checked',
              isAvailable: true,
            },
            {
              label: 'Pencatatan realtime berbasis AI',
              labelDesktop: 'Pencatatan realtime berbasis AI',
              value: 'checked',
              isAvailable: true,
            },
            {
              label: 'Dashboard cashflow',
              labelDesktop: 'Dashboard cashflow',
              value: 'checked',
              isAvailable: true,
            },
            {
              label: 'Ringkasan cashflow (tabel)',
              labelDesktop: 'Ringkasan cashflow (tabel)',
              value: 'checked',
              isAvailable: true,
            },
            {
              label: 'Kirim banyak input catatan sekaligus',
              labelDesktop: 'Kirim banyak input catatan sekaligus*',
              value: 'checked',
              isAvailable: true,
            },
            {
              label: 'Export data ke file excel/csv',
              labelDesktop: 'Export data ke file excel/csv*',
              value: 'checked',
              isAvailable: true,
            },
            {
              label: 'Privasi dan keamanan data terjamin',
              labelDesktop: 'Privasi dan keamanan data',
              value: 'Terjamin',
              isAvailable: true,
            },
          ],
        },
        {
          slug: 'Family',
          normalPrice: 42000,
          discountPrice: 61000,
          list: [
            {
              label: 'Family',
              labelDesktop: 'Digunakan untuk kebutuhan:',
              value: 'Family',
              isAvailable: true,
            },
            {
              label: 'Pencatatan keuangan lewat Whatsapp berbasis AI',
              labelDesktop: 'Bisa catat/rekap lewat',
              value: 'Whatsapp',
              isAvailable: true,
            },
            {
              label: 'Jumlah akun 3',
              labelDesktop: 'Jumlah akun yang melakukan rekapan',
              value: '3',
              isAvailable: true,
            },
            {
              label: 'Pencatatan dalam bentuk teks dan gambar',
              labelDesktop: 'Kirim input pencatatan dalam bentuk',
              value: 'Teks dan gambar',
              isAvailable: true,
            },
            {
              label: 'Cek mutasi transaksi dari Whatsapp',
              labelDesktop: 'Cek mutasi transaksi dari Whatsapp',
              value: 'checked',
              isAvailable: true,
            },
            {
              label: 'Cek ringkasan/summary dari Whatsapp',
              labelDesktop: 'Cek ringkasan/summary dari Whatsapp',
              value: 'checked',
              isAvailable: true,
            },
            {
              label: 'Cek sisa saldo dari Whatsapp',
              labelDesktop: 'Cek sisa saldo dari Whatsapp',
              value: 'checked',
              isAvailable: true,
            },
            {
              label: 'Cari catatan transaksi di Whatsapp',
              labelDesktop: 'Cari catatan transaksi di Whatsapp',
              value: 'checked',
              isAvailable: true,
            },
            {
              label: 'Edit catatan transaksi di Whatsapp',
              labelDesktop: 'Edit catatan transaksi di Whatsapp',
              value: 'checked',
              isAvailable: true,
            },
            {
              label: 'Input struk/bill tulisan tangan',
              labelDesktop: 'Input struk/bill tulisan tangan',
              value: 'checked',
              isAvailable: true,
            },
            {
              label: 'Pencatatan realtime berbasis AI',
              labelDesktop: 'Pencatatan realtime berbasis AI',
              value: 'checked',
              isAvailable: true,
            },
            {
              label: 'Dashboard cashflow',
              labelDesktop: 'Dashboard cashflow',
              value: 'checked',
              isAvailable: true,
            },
            {
              label: 'Ringkasan cashflow',
              labelDesktop: 'Ringkasan cashflow',
              value: 'checked',
              isAvailable: true,
            },
            {
              label: 'Kirim banyak input catatan sekaligus',
              labelDesktop: 'Kirim banyak input catatan sekaligus',
              value: 'checked',
              isAvailable: true,
            },
            {
              label: 'Export data ke file excel/csv',
              labelDesktop: 'Export data ke file excel/csv',
              value: 'checked',
              isAvailable: true,
            },
            {
              label: 'Privasi dan keamanan data terjamin',
              labelDesktop: 'Privasi dan keamanan data',
              value: 'Terjamin',
              isAvailable: true,
            },
          ],
        },
      ],
    };
  },
  mounted() {
    this.screenWidth = this.$screenSize.getScreenWidth();

    this.removeResizeListener = this.$screenSize.onScreenWidthChange(
      (width) => {
        this.screenWidth = width;
      }
    );
  },
  beforeDestroy() {
    if (this.removeResizeListener) {
      this.removeResizeListener();
    }
  },
};
</script>
