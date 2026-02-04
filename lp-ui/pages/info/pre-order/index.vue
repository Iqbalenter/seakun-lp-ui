<template>
  <div>
    <div class="">
      <div class="md:bg-[#EEFFF6] container pt-[24px] md:pt-[100px]">
        <Breadcrumb :text="'Pre-order Information'" />
      </div>
      <div
        class="md:bg-[#EEFFF6] container py-[20px] pb-[24px] md:pb-[58px] lg:flex gap-[60px] lg:items-center"
      >
        <div class="block lg:hidden">
          <img
            class="w-full"
            src="/images/info/hero-preorder-mobile.webp"
            alt="paket pre order"
          />
        </div>
        <div
          class="tn:w-full md:w-[634px] tn:text-[12px] md:text-[28px] text-left tn:leading-[16px] md:leading-[31px] mt-4"
        >
          <h1
            class="text-[20px] lg:text-[28px] font-bold text-[#417465] leading-5 lg:leading-7"
          >
            Paket Pre-Order
          </h1>
          <div class="text-[12px] lg:text-[18px] mt-2 leading-5 lg:leading-7">
            Paket Pre-Order adalah paket dimana
            <span class="font-bold"
              >akun akan dibuat setelah member dalam satu grup telah full</span
            >
            (jumlah member dalam grup tergantung dari Provider Entertainment
            yang dipilih).
          </div>
          <div class="text-[12px] lg:text-[18px] mt-2 leading-5 lg:leading-7">
            Setelah proses pendaftaran, Admin akan menghubungi kamu melalui
            Whatsapp untuk menginformasikan jumlah member saat ini, masa tunggu
            yang diperlukan, notifikasi grup jika telah full dan akun akan
            dibuat. Member melakukan pembayaran setelah grup full, akun akan
            dibagikan ke member setelah pembayaran diterima.
          </div>
        </div>
        <div class="hidden lg:block">
          <img
            class="w-[365px]"
            src="/images/info/hero-preorder.webp"
            alt="paket pre order"
          />
        </div>
      </div>
      <div class="container relative">
        <div
          class=" absolute top-0 left-0 w-full h-full lg:bg-[#EEFFF6]"
          style="clip-path: inset(0 0 50% 0)"
        ></div>

        <div class="relative z-10">
          <div
            class="bg-[#7FD5C4] rounded-[20px] pt-[28px] md:pt-[40px] pb-[28px] md:pb-[42px] px-[23px] md:px-[105px]"
          >
            <h1
              class="text-[18px] md:text-[28px] font-bold text-center text-white"
            >
              Flow Paket Pre-Order
            </h1>
            <div
              class="grid grid-cols-2 gap-[24px] lg:gap-[64px] items-center justify-items-center mt-[12px] md:mt-[24px] lg:grid-cols-5"
            >
              <div
                v-for="(flow, id) in orderFlows"
                :key="id"
                class="relative flex flex-col items-center text-center h-[156px]"
                :class="
                  id === orderFlows.length - 1
                    ? 'col-span-2 justify-self-center lg:col-span-1'
                    : ''
                "
              >
                <img
                  :src="`/images/info/flow-${id + 1}.webp`"
                  :alt="flow.name"
                  :class="flow.style"
                />
                <div class="inline-flex  items-center justify-center space-x-2 mt-2 whitespace-nowrap">
                  <div
                    class="w-5 h-5 bg-[#4DAC99] rounded-full flex items-center justify-center text-[11px] text-white whitespace-nowrap"
                  >
                    {{ id + 1 }}
                  </div>
                  <span class="text-white text-[12px] md:text-[18px] font-bold">
                    {{ flow.name }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="container">
      <div
        class="md:flex gap-[60px] mt-[24px] md:mt-[88px] mb-[24px] md:mb-[100px]"
      >
        <div class="hidden md:block w-[470px] ml-[22px]">
          <img class="w-[470px]" src="/images/info/faq.webp" alt="faq" />
        </div>
        <div class="block md:hidden text-center">
          <h1 class="font-bold text-[20px]">Frequently Asked Questions</h1>
        </div>
        <div class="tn:w-full md:w-[545px] tn:space-y-[12px]">
          <Accordion
            v-for="(faq, id) in dataFaq"
            :key="id"
            :is-show-answer="faq.isShow"
            :title="faq.question"
            :answer="faq"
            @toggleShow="toggleShow"
            class="w-full"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Accordion from '~/components/atoms/Accordion.vue';
import Breadcrumb from '~/components/atoms/Breadcrumb.vue';

export default {
  name: 'PreOrderPage',
  layout: 'new',
  components: {
    Accordion,
    Breadcrumb,
  },
  data() {
    return {
      orderFlows: [
        {
          name: 'Daftar',
          img: 'register',
          style: 'w-[120px]',
        },
        {
          name: 'Tunggu Grup Full',
          img: 'waiting',
          style: 'w-[128px]',
        },
        {
          name: 'Bayar',
          img: 'pay',
          style: 'w-[110px]',
        },
        {
          name: 'Terima Akun',
          img: 'receive-account',
          style: 'w-[120px]',
        },
        {
          name: 'Enjoy!',
          img: 'enjoy',
          style: 'w-[120px]',
        },
      ],
      dataFaq: [
        {
          id: 1,
          question: 'Berapa lama saya harus menunggu grup full?',
          answer:
            'Masa tunggu biasanya 1 minggu, kami akan menginformasikan jika dalam 1 minggu mendaftar apakah grup telah full atau masih ada slot kosong.',
          isShow: false,
        },
        {
          id: 2,
          question: 'Kapan saya harus bayar?',
          answer:
            'Member melakukan pembayaran setelah grup full dan akun telah dibuat. Admin akan menginformasikan setiap proses melalui Whatsapp.',
          isShow: false,
        },
        {
          id: 3,
          question: 'Bagaimana jika saya ingin berhenti berlangganan?',
          answer:
            'Akun berlangganan berlaku untuk 1 bulan setelah akun dibuat. Seminggu sebelum masa berlangganan habis, Admin akan menginformasikan ke setiap member apakah ingin lanjut atau berhenti berlangganan.',
          isShow: false,
        },
        {
          id: 4,
          question:
            'Bagaimana jika dalam 1 grup ada member yang berhenti berlangganan?',
          answer:
            'Seminggu sebelum masa berlaku habis, Seakun.id akan mencarikan pengganti member yang berhenti berlangganan. Jika setelah masa berlangganan habis tapi belum ada member baru yang mengisi slot, maka Grup akan memasuki masa tunggu seperti proses di awal.',
          isShow: false,
        },
      ],
    };
  },
  methods: {
    toggleShow(id) {
      this.dataFaq[id - 1].isShow = !this.dataFaq[id - 1].isShow;
    },
  },
};
</script>

<style>
.bg-pre-order {
  background: linear-gradient(90deg, #336557 0%, #8dcabe 100%);
}
</style>
