<template>
  <div id="rekafin-guide">
    <hr class="border border-[#E9EDEC] my-6 md:hidden" />
    <div class="bg-[#F6FFFD] border border-[#E8EBF5] rounded-lg p-4">
      <p class="font__basic text-sm font-semibold">
        Panduan Awal Menggunakan Rekafin
      </p>
      <hr class="border border-[#DEF3EF] my-[10px]" />
      <div class="space-y-3 lg:space-y-4">
        <section
          v-for="(guide, index) in guidesSteps"
          :key="index"
          class="relative z-20 flex items-start gap-2"
        >
          <div
            class="w-5 h-5 md:w-[22px] md:h-[22px] flex items-center justify-center bg-primary text-white rounded-full"
          >
            <p
              class="w-5 h-5 md:w-[22px] md:h-[22px] text-xs font-bold flex justify-center items-center"
            >
              {{ index + 1 }}
            </p>
            <!-- Vertical Line -->
            <div
              v-if="index + 1 !== guidesSteps.length"
              class="w-1 rounded-[10px] bg-[#D1D9F6] absolute top-0 -bottom-5 -z-10"
            />
          </div>
          <div>
            <p class="text-xs font-semibold font__basic">{{ guide.title }}</p>
            <section v-for="desc in guide.description" :key="desc.text">
              <div class="text-xs font__basic" v-html="linkify(desc.text)" />
            </section>
            <section v-for="list in guide.list" :key="list.label" class="mt-1">
              <div class="flex items-start gap-1">
                <img
                  src="/images/rekafin/icons/guide-checked.svg"
                  alt="checked"
                  class="w-[18px] h-[18px] mt-[2px]"
                />
                <p class="text-xs font__basic">{{ list.label }}</p>
              </div>
              <ul v-for="info in list.details" :key="info" class="ml-10">
                <li class="list-disc text-xs font__basic">{{ info }}</li>
              </ul>
            </section>
            <Button
              v-if="index === 0"
              @click="onClickCreateNote"
              class="!border border-primary bg-[#08A081] text-white h-8 flex justify-center items-center w-fit mt-2 px-6 !rounded-[6px]"
            >
              <div class="flex items-center gap-1">
                <img
                  class="w-[18px]"
                  src="/images/rekafin/icons/whatsapp.svg"
                  alt="loading"
                />
                <p class="text-xs font-semibold">Mulai Catat</p>
              </div>
            </Button>
            <a
              href="https://api.whatsapp.com/send/?phone=6285945009202&text&type=phone_number&app_absent=0"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                v-if="index + 1 === guidesSteps.length"
                class="!border border-primary bg-[#ffff] text-primary h-8 flex justify-center items-center w-fit mt-2 px-6 !rounded-[6px]"
              >
                <p class="text-xs font-semibold">Hubungi Admin</p>
              </Button>
            </a>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<script>
import Button from '~/components/atoms/Button.vue';

export default {
  props: {
    mainOrder: {
      type: Object,
      default: () => {},
    },
  },
  components: {
    Button,
  },
  computed: {
    isPersonalPlan() {
      const pkg = this.mainOrder?.order?.packageName;
      console.log('pkg', pkg);

      if (pkg === 'UMKM') return false;
      return true;
    },
  },
  data() {
    return {
      guidesSteps: [
        {
          title: 'Mulai via WhatsApp',
          description: [
            {
              text:
                'Kamu bisa mulai langsung melakukan pencatatan lewat WhatsApp dengan menghubungi whatsapp berikut ',
            },
          ],
        },
        {
          title: 'Apa yang bisa dilakukan via WhatsApp',
          list: [
            {
              label:
                'Catat transaksi tanpa template baku, contoh: Makan malam 30K via BCA',
            },
            {
              label: 'Pilih tanggal sesuai kebutuhan (custom date)',
            },
            {
              label: 'Input banyak transaksi sekaligus (bulking)',
            },
            {
              label: 'Cek pemasukan & pengeluaran hari ini',
            },
            {
              label: 'Cek saldo terakhir kapan saja',
            },
            {
              label: 'Kirim inputan berupa foto bill/kwitansi',
            },
            {
              label: 'Cek mutasi transaksi',
            },
            {
              label:
                'Tersedia informasi saldo masing-masing rekening dan wallet. Input: Cek saldo',
            },

            {
              label: 'Hapus catatan dengan cara:',
              details: [
                'Reply transaksi yang mau dihapus dengan kata "hapus" atau "delete"',
                'Contoh: “hapus CF-QWERTY1234” atau “delete CF-QWERTY1234”',
              ],
            },
          ],
        },
        {
          title: 'Dashboard Website',
          description: [
            {
              text:
                'Kamu bisa melihat catatan keuangan dengan login ke dashboard, login di https://rekafin.id/signin',
            },
          ],
          list: [
            {
              label: 'Edit dan hapus catatan',
            },
            {
              label: 'Filter catatan sesuai kebutuhan',
            },
            {
              label: 'Lihat summary pemasukan & pengeluaran',
            },
            {
              label: 'Lihat pengeluaran sumber dari rekening/wallet',
            },
          ],
        },
        {
          title: 'Panduan Penggunaan Rekafin',
          description: [
            {
              text: 'Cek panduan penggunaan rekafin',
            },
            {
              text: 'https://rekafin.id/dashboard/guide',
            },
          ],
        },
        {
          title: 'Butuh bantuan?',
          description: [
            {
              text: 'Hubungi admin jika ada kendala penggunaan.',
            },
          ],
        },
      ],
    };
  },

  methods: {
    onClickCreateNote() {
      const phoneNumber = this.isPersonalPlan
        ? '6287776940984'
        : '6285185060313';
      console.log(' this.isPersonalPlan', this.isPersonalPlan);

      const url = `https://wa.me/${phoneNumber}`;
      window.open(url, '_blank');
    },
    linkify(text) {
      const urlRegex = /(https?:\/\/[^\s]+)/g;
      return text.replace(
        urlRegex,
        (url) =>
          `<a href="${url}" target="_blank" rel="noopener noreferrer" class="text-blue-500 underline">${url}</a>`
      );
    },
  },
};
</script>
<style scoped>
.font__basic {
  line-height: 165%;
  letter-spacing: 0%;
}
</style>
