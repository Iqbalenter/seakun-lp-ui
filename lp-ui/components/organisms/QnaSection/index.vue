<template>
  <div id="qna" class="pb-[78px] relative z-20 bg-[#ffff]">
    <!-- Shape -->
    <img
      src="/images/background/qna/shape-light.webp"
      alt="shape"
      class="left-0 right-0 absolute -top-5 hidden lg:block"
    />
    <img
      src="/images/background/qna/shape-mobile.webp"
      alt="shape"
      class="left-0 right-0 absolute top-24 lg:hidden -z-10 object-contain"
    />
    <!-- Shape -->
    <div
      class="container pt-8 sm:pt-14 md:pt-16 lg:pt-24 xl:pt-[115px] text-main relative"
    >
      <div class="text-center">
        <p class="text-title">Frequently Asked Question (FAQ)</p>
        <p class="text-base lg:text-lg font-light mt-1 text-main/80">
          Berikut ini pertanyaan-pertanyaan yang sering ditanyakan pengguna
        </p>
      </div>

      <div
        v-if="isWideScreen"
        class="lg:bg-[url('/images/background/qna/qna-background.webp')] bg-contain bg-no-repeat bg-top w-[797px] min-h-[458px] lg:flex items-center justify-center mx-auto mt-10 xl:mt-[60px] relative py-6"
      >
        <div class="w-[600px] ml-[102px] space-y-4 relative z-20">
          <Accordion
            v-for="item in currentPage == 1
              ? dataFaq.slice(0, 4)
              : dataFaq.slice(4, 8)"
            :key="item.id"
            :data="item"
          />

          <div class="flex justify-center items-center gap-5">
            <div
              class="w-[26px] h-[26px] bg-primary rounded-full flex items-center justify-center"
              @click="changePage(1)"
              :class="
                currentPage == 1
                  ? 'cursor-not-allowed opacity-30'
                  : 'cursor-pointer'
              "
            >
              <img
                src="/images/icons/atoms/pagination-chevron.svg"
                alt="chevron"
                class="w-[14px] rotate-180"
              />
            </div>
            <div
              class="w-[26px] h-[26px] bg-primary rounded-full flex items-center justify-center"
              @click="changePage(2)"
              :class="
                currentPage == 2
                  ? 'cursor-not-allowed opacity-30'
                  : 'cursor-pointer'
              "
            >
              <img
                src="/images/icons/atoms/pagination-chevron.svg"
                alt="chevron"
                class="w-[14px]"
              />
            </div>
          </div>
        </div>
      </div>
      <div v-else class="mt-4 sm:mt-5 md:mt-6 space-y-4 relative z-40">
        <Accordion v-for="item in dataFaq" :key="item.id" :data="item" />
      </div>
    </div>
  </div>
</template>

<script>
import Accordion from '~/components/shared/Accordion.vue';
export default {
  components: {
    Accordion,
  },
  computed: {
    isWideScreen() {
      return this.screenWidth >= 1024;
    },
  },
  data() {
    return {
      screenWidth: 0,
      currentPage: 1,
      dataFaq: [
        {
          id: 1,
          question: 'Kapan masa berlangganan di Seakun aktif?',
          answer:
            'Masa berlangganan terhitung ketika Admin Whatsapp memberikan akun sharing, link invitation atau mengundang kamu ke grup premium. Masa berlangganan akan tetap berjalan walaupun kamu tidak meng-accept undangan yang telah dikirimkan.',
          isShow: false,
        },
        {
          id: 2,
          question:
            'Bagaimana mekanisme untuk melanjutkan langganan di Seakun?',
          answer:
            'Seminggu dan maksimal sehari sebelum masa berlangganan habis, kamu akan menerima reminder perpanjangan melalui email & Whatsapp yang terdaftar. Jika kamu ingin melanjutkan masa berlangganan, silakan melakukan transfer ke rekening / e-wallet Seakun dengan nominal yang diinformasikan.',
          isShow: false,
        },
        {
          id: 3,
          question: 'Apa perbedaan seakun dengan platform langganan yang lain?',
          answer:
            'Seakun adalah platform yang konsepnya mempertemukan kamu dengan kawan berlangganan yang mempunyai interest yang sama, sehingga akun hanya dishare ke member dalam satu grup tertentu aja. Berbeda dengan seller akun sharing yang biasanya akan menyebarkan akun ke banyak orang. Skema harga Seakun sangat transparan karena harga berlangganan adalah harga yang dibagi rata dengan jumlah member dalam satu grup.',
          isShow: false,
        },
        {
          id: 4,
          question: 'Apa perbedaan User Host dan User Reguler?',
          answer:
            'User Host adalah user yang diberi wewenang untuk melakukan pendaftaran dan pembayaran langsung ke provider seperti Netflix. Pembayaran provider akan sepenuhnya diganti oleh Seakun ketika pembayaran sudah terdebet. Sedangkan User Reguler, kamu tinggal terima jadi saja, proses pendaftaran ke provider dan pencarian kawan berlangganan akan dihandle oleh Seakun.',
          isShow: false,
        },
        {
          id: 5,
          question: 'Payment method apa saja yang available di Seakun?',
          answer: 'Bank transfer Mandiri, BCA, Jenius, Gopay, LinkAja',
          isShow: false,
        },
        {
          id: 6,
          question: 'Bagaimana prosedur menjadi User Host?',
          answer: [
            'Daftar dengan memilih paket User Host. Misal User Host Netflix',
            'Admin akan melakukan konfirmasi melalui Whatsapp',
            'Lakukan pendaftaran menggunakan akun yang ditentukan oleh Admin',
            'Lakukan pembayaran di provider menggunakan kartu kredit/debit/gopay (khusus Netflix)',
            'Setelah berhasil melakukan pembayaran, informasikan ke Admin',
            'Admin akan mengirimkan pengganti dana yang terdebet',
          ],
          list: true,
          isShow: false,
        },
        {
          id: 7,
          question: 'Bagaimana bila ada kendala ketika proses pembayaran?',
          answer: `Bila kamu mengalami kendala dalam melakukan proses pembayaran, seperti: tidak mendapat konfirmasi dan follow up. Mohon isi form pada <a href='https://forms.gle/t1AbaxnjEtJr8NAPA' target='_blank' class='text-primary font-bold'>link ini</a>. Kami akan segera menghubungi kamu maksimal dalam 1x24 jam.`,
          isShow: false,
        },
        {
          id: 8,
          question:
            'Apa yang harus dilakukan bila akun langganan mengalami masalah?',
          answer: `Bila akun kamu mengalami masalah, seperti: telah melakukan pembayaran namun akun berubah menjadi free kembali. Mohon isi form pada <a href='https://forms.gle/t1AbaxnjEtJr8NAPA' target='_blank' class='text-primary font-bold'>link ini</a>. Kami akan segera menghubungi kamu maksimal 1x24 jam.`,
          isShow: false,
        },
      ],
    };
  },
  mounted() {
    this.updateScreenWidth();
    window.addEventListener('resize', this.updateScreenWidth);
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.updateScreenWidth);
  },
  methods: {
    updateScreenWidth() {
      if (process.client) {
        this.screenWidth = window.innerWidth;
      }
    },
    changePage(page) {
      if (this.currentPage !== page) {
        this.currentPage = page;
      }
    },
  },
};
</script>

<style></style>
