<template>
  <div>
    <!-- tab menu additional info for mobile -->
    <div
      class="rounded-t-[10px] bg-[#EFFAF8] overflow-x-auto overscroll-auto hide-scrollbar border border-[#A0A3BD26]/[15%] lg:hidden"
    >
      <div class="flex items-center gap-[4px]">
        <div
          v-for="(menu, id) in bottomMenus"
          :key="id"
          class="min-w-max pt-[15px] px-3 text-sm"
          :class="`${
            menu.value == selectedMenu.value
              ? 'text-primary font-bold'
              : ' cursor-pointer text-[#66738F]'
          }`"
          @click="
            menu.value !== selectedMenu.value
              ? (selectedMenu = menu)
              : (selectedMenu = selectedMenu)
          "
        >
          <p class="px-[15px]">
            {{ menu.name }}
          </p>
          <div
            class="mt-[10px]"
            :class="`${
              menu.value == selectedMenu.value
                ? 'border-b-2 border-green-seakun-secondary-dark underlined'
                : ' cursor-pointer'
            }`"
          ></div>
        </div>
      </div>
    </div>
    <!-- tab menu additional info for mobile -->

    <!-- tab menu additional info for desktop -->
    <div
      class="hidden lg:block rounded-t-[10px] border p-3 border-[#A0A3BD]/[35%]"
    >
      <div class="flex items-center">
        <div
          v-for="(menu, id) in bottomMenus"
          :key="id"
          class="min-w-max p-[15px] text-base"
          :class="`${
            menu.value == selectedMenu.value
              ? ' bg-[#DFF6F2] rounded-[8px] font-bold text-primary'
              : ' cursor-pointer text-[#66738F]'
          }`"
          @click="
            menu.value !== selectedMenu.value
              ? (selectedMenu = menu)
              : (selectedMenu = selectedMenu)
          "
        >
          <p class="px-[15px]">{{ menu.name }}</p>
        </div>
      </div>
    </div>
    <!-- tab menu additional info for desktop -->

    <!-- content menu additional info -->
    <div
      class="border border-[#A0A3BD]/[35%] rounded-b-[10px] p-[12px] bg-[#ffff] text-xs md:text-sm"
    >
      <div v-if="selectedMenu.value == 'information'">
        <div class="p-[12px] bg-[#EEFDFA] leading-5 lg:leading-6 rounded-[4px]">
          <div v-html="additionalInfo"></div>
        </div>
      </div>

      <div
        v-else-if="selectedMenu.value == 'features'"
        class="space-y-[6px] lg:space-y-[10px] relative"
      >
        <div
          v-for="(feat, id) in features"
          :key="id"
          class="flex gap-[8px] lg:gap-[12px] items-start relative z-30"
        >
          <div
            class="w-[18px] lg:w-[24px] h-[18px] lg:h-[24px] rounded-full bg-[#00BA88] text-white flex justify-center items-center text-[11px] lg:text-[14px] mt-[2px] lg:mt-0"
          >
            {{ id + 1 }}
          </div>
          <div
            v-html="feat"
            class="text-[12px] lg:text-[14px] max-w-[90%] mt-[3px] lg:mt-[2px]"
          />
        </div>
      </div>
      <div
        v-else-if="selectedMenu.value === 'how-to-use'"
        class="px-[2px] md:px-1 lg:px-3 lg:py-2"
      >
        <div class="space-y-2 md:space-y-3 lg:space-y-5">
          <section
            v-for="(item, index) in originalSteps"
            :key="index"
            class="flex gap-2 md:gap-3 lg:gap-4 items-center"
          >
            <img
              :src="`/images/rekafin/how-to-use/${item.id}.webp`"
              :alt="item.step"
              class="w-[80px] lg:w-[100px] object-contain"
            />
            <div class="leading-[165%] tracking-[0%]">
              <p class="text-sm lg:text-base font-semibold">{{ item.step }}</p>
              <p class="text-xs lg:text-sm">{{ item.description }}</p>
            </div>
          </section>
        </div>
      </div>
    </div>
    <!-- content menu additional info -->
  </div>
</template>

<script>
export default {
  props: {
    selectedPackage: {
      type: Object,
      default: () => {},
    },
  },
  data() {
    return {
      selectedMenu: {},
      isLoadingGroup: false,
      bottomMenus: [
        {
          name: 'Informasi',
          value: 'information',
        },
        {
          name: 'Fitur-fitur',
          value: 'features',
        },
        {
          name: 'Cara Penggunaan',
          value: 'how-to-use',
        },
      ],
      additionalInfo:
        '<b>Rekafin</b> adalah tool berbasis AI yang memudahkan kamu mencatat dan mengelola keuangan langsung lewat WhatsApp, terhubung otomatis dengan dashboard pintar untuk memantau semua pemasukan dan pengeluaranmu. Dilengkapi dengan dashboard dan spreadsheet dengan banyak fitur untuk analisa.',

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
    };
  },
  computed: {
    features() {
      console.log(
        'this.selectedPackage?.packageName',
        this.selectedPackage?.packageName
      );

      const packageName = this.selectedPackage?.packageName || '';
      if (packageName === 'UMKM') {
        return [
          'Bisa catat atau rekap lewat Whatsapp atau Telegram',
          'Jumlah akun yang melakukan rekapan 3',
          'Kirim input pencatatan dalam bentuk teks gambar, dan pdf',
          'Cek mutasi transaksi dari Whatsapp',
          'Durasi berlangganan 1, 6 dan 12 bulan',
          `Pilihan kategori (19 Kategori Bisnis) 
            <br/>
            <span class="font-semibold leading-[18px] lg:leading-5">Kategori Pemasukan: </span>Penjualan, Komisi & Bagi Hasil, Return Investasi, Bunga Tabungan, Pendapatan Lainnya.
            <br/>
            <span class="font-semibold leading-[18px] lg:leading-5">Kategori pengeluaran: </span> Bahan Baku, Ongkos Kirim, Operasional Produksi, Operasional Kantor, Gaji, Bonus, Iklan, Endorse, Komisi Afiliasi, Transportasi, Sewa, Administrasi, Pajak, Pengeluaran Lainnya.
          `,
          'Cek ringkasan atau summary dari Whatsapp',
          'Cek sisa saldo dari Whatsapp',
          'Cari catatan transaksi di Whatsapp',
          'Input struk atau bill tulisan tangan',
          'Pencatatan realtime berbasis AI',
          'Dashboard cashflow',
          'Ringkasan cashflow',
          'Export data ke file excel/csv',
          'Kirim banyak input catatan sekaligus',
        ];
      }
      if (packageName === 'Family') {
        return [
          'Bisa catat atau rekap lewat Whatsapp',
          'Jumlah akun yang melakukan rekapan 3',
          'Kirim input pencatatan dalam bentuk teks dan gambar',
          'Cek mutasi transaksi dari Whatsapp',
          'Durasi berlangganan 1, 6 dan 12 bulan',
          `Pilihan kategori (20 Kategori Familiy) 
            <br/>
            <span class="font-semibold leading-[18px] lg:leading-5">Kategori Pemasukan: </span>Gaji, Penjualan, Bagi Hasil, Investasi, Top Up, Pemasukan Lainnya.
            <br/>
            <span class="font-semibold leading-[18px] lg:leading-5">Kategori pengeluaran: </span> Kebutuhan Pekerjaan, Kebutuhan Pokok, Kesehatan, Transportasi, Cicilan, Hiburan, Tagihan, Tabungan, Donasi, Pendidikan, Investasi, Top Up, Shopping, Pengeluaran Lainnya.
          `,
          'Cek ringkasan atau summary dari Whatsapp',
          'Cek sisa saldo dari Whatsapp',
          'Cari catatan transaksi di Whatsapp',
          'Input struk atau bill tulisan tangan',
          'Pencatatan realtime berbasis AI',
          'Dashboard cashflow',
          'Ringkasan cashflow',
          'Kirim banyak input catatan sekaligus',
        ];
      }
      return [
        'Bisa catat atau rekap lewat Whatsapp',
        'Jumlah akun yang melakukan rekapan 1',
        'Kirim input pencatatan dalam bentuk teks dan gambar',
        'Cek mutasi transaksi dari Whatsapp',
        'Durasi berlangganan 1, 6 dan 12 bulan',
        `Pilihan kategori (20 Kategori Personal) 
            <br/>
            <span class="font-semibold leading-[18px] lg:leading-5">Kategori Pemasukan: </span>Gaji, Penjualan, Bagi Hasil, Investasi, Top Up, Pemasukan Lainnya.
            <br/>
            <span class="font-semibold leading-[18px] lg:leading-5">Kategori pengeluaran: </span> Kebutuhan Pekerjaan, Kebutuhan Pokok, Kesehatan, Transportasi, Cicilan, Hiburan, Tagihan, Tabungan, Donasi, Pendidikan, Investasi, Top Up, Shopping, Pengeluaran Lainnya.
          `,
        'Cek ringkasan atau summary dari Whatsapp',
        'Cek sisa saldo dari Whatsapp',
        'Cari catatan transaksi di Whatsapp',
        'Input struk atau bill tulisan tangan',
        'Pencatatan realtime berbasis AI',
        'Dashboard cashflow',
        'Ringkasan cashflow',
        'Kirim banyak input catatan sekaligus',
      ];
    },
  },
  mounted() {
    this.selectedMenu = this.bottomMenus[0];
  },
  methods: {},
};
</script>
