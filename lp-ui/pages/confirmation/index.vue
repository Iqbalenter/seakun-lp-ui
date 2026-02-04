<template>
  <div class="w-full font-family">
    <div class="container">
      <div
        class="lg:flex pb-[44px] lg:pb-[48px]"
        :class="[isWebView ? 'pt-5 lg:pt-8' : 'pt-[81px] lg:pt-[112px]']"
      >
        <div class="lg:w-[728px]">
          <Adsense
            styleAds="h-[160px] md:h-[160px] mb-4"
            slotAds="8541468485"
          />
          <div
            class="col bg-[#F1FEFB] border border-[#CDEFE7] pb-[36px] lg:pb-[31px] pt-[31px] lg:pt-[51px] px-[16px] lg:px-[46px] gap-3 md:mt-0 rounded-2xl"
          >
            <div v-if="waitingListConfirmation.loading">
              <div
                class="w-full flex justify-center text-primary opacity-50 tn:pb-6 tn:pt-20"
              >
                <i class="fa-solid fa-circle-notch fa-spin fa-5x mx-auto"></i>
              </div>
              <h3
                class="text-center tn:text-2xl md:text-3xl font-bold tn:mb-3 md:mb-6"
              >
                Harap Menunggu...
              </h3>
              <p
                v-if="orderType === 'user-host'"
                class="text-[#2d2d2d] opacity-80 tn:text-sm md:text-base text-center"
              >
                Harap menunggu, kamu sedang melakukan konfirmasi ke sistem
                Seakun bahwa kamu sudah komitmen untuk menjadi User Host. Harap
                tidak menutup browser sebelum proses selesai.
              </p>
              <p
                v-else
                class="text-[#2d2d2d] opacity-80 tn:text-sm md:text-base text-center"
              >
                Harap menunggu, kamu sedang melakukan konfirmasi ke sistem
                Seakun bahwa kamu sudah komitmen untuk ikut pre-order. Harap
                tidak menutup browser sebelum proses selesai.
              </p>
            </div>

            <transition name="slide-up">
              <div
                v-if="
                  !waitingListConfirmation.loading &&
                  waitingListConfirmation.status === 1
                "
              >
                <div class="tn:pb-4">
                  <img
                    src="/images/thankyou/confirm-success.svg"
                    alt="confirm success"
                    style="margin: 0 auto"
                  />
                </div>
                <h3
                  class="text-center text-[#08A081] tn:text-2xl md:text-3xl font-bold tn:mb-3 md:mb-6"
                >
                  Konfirmasi Berhasil!
                </h3>
                <div v-if="orderType === 'user-host'">
                  <p
                    class="text-[#2d2d2d] opacity-80 tn:text-sm md:text-base text-justify lg:text-left"
                  >
                    Kamu sudah terkonfirmasi fix menjadi User Host
                    <b>{{ dataOrder.provider }}</b> di Seakun.id dengan nomor
                    order <b>{{ dataOrder.orderNumber }}</b
                    >. Seakun akan menghubungi kamu untuk melakukan pembayaran
                    setelah seluruh member dalam satu grup telah terkumpul.
                    Informasi ini akan dikirimkan dari email dan aplikasi.
                    <br />
                    <br />
                  </p>
                  <AppBanner orderType="user-host" />
                  <div class="w-full mt-[31px] lg:mt-[24px]">
                    <Button
                      class="w-full bg-green-seakun text-white py-3"
                      label="Kembali ke Beranda"
                      @click="toHomePage"
                    />
                  </div>
                </div>
                <div v-else>
                  <p
                    class="text-[#2d2d2d] opacity-80 tn:text-sm md:text-base text-justify lg:text-left"
                  >
                    Kamu sudah terkonfirmasi fix bergabung di paket pre-order
                    <b>{{ dataOrder.provider }} </b> di Seakun.id dengan nomor
                    order <b>{{ dataOrder.orderNumber }}</b
                    >. Seakun akan menghubungi kamu untuk melakukan pembayaran
                    setelah seluruh member dalam satu grup telah terkumpul.
                    Informasi ini akan dikirimkan dari email dan aplikasi.
                    <br />
                    <br />
                  </p>
                  <AppBanner />
                  <div class="w-full mt-[31px] lg:mt-[24px]">
                    <Button
                      class="w-full bg-green-seakun text-white py-3"
                      label="Kembali ke Beranda"
                      @click="toHomePage"
                    />
                  </div>
                </div>

                <!-- <div class="tn:mt-4 md:mt-8 text-center">
            <p class="font-semibold tn:text-sm md:text-base">
              Sedang mengalihkan ke whatsapp Seakun...
            </p>
            <p class="tn:text-xl md:text-2xl font-bold">{{ countdown }}</p>
          </div> -->
              </div>
            </transition>

            <transition name="slide-up">
              <div
                v-if="
                  !waitingListConfirmation.loading &&
                  waitingListConfirmation.status === 2
                "
              >
                <div class="tn:pb-4 tn:pt-10">
                  <img
                    src="/images/thankyou/already-confirm.png"
                    alt="already confirmed"
                    style="margin: 0 auto"
                  />
                </div>
                <h3
                  class="text-center tn:text-2xl md:text-3xl font-bold tn:mb-3 md:mb-6"
                >
                  Ooops...
                </h3>
                <p
                  v-if="orderType === 'user-host'"
                  class="text-[#2d2d2d] opacity-80 tn:text-sm md:text-base text-center"
                >
                  Kamu sudah melakukan konfirmasi sebagai User Host. Nama dan
                  data diri kamu sudah dimasukkan ke dalam available grup
                  sebagai User Host. Kamu akan dihubungi Admin Seakun dalam
                  waktu 1 x 24 jam.
                </p>
                <p
                  v-else
                  class="text-[#2d2d2d] opacity-80 tn:text-sm md:text-base text-center"
                >
                  Kamu sudah melakukan konfirmasi ikut Pre-Order. Nama dan data
                  diri kamu sudah dimasukkan ke dalam available grup. Mohon
                  menunggu sampai grup terisi penuh ya, kamu akan segera
                  dihubungi Admin Seakun.
                </p>
                <div class="w-full tn:mt-8 md:mt-12 md:px-12">
                  <Button
                    class="w-full bg-green-seakun text-white py-3 font-bold"
                    label="Patungan layanan lain yuk!"
                    @click="toHomePage"
                  />
                </div>
              </div>
            </transition>
          </div>
          <!-- <div
            class="mt-4 lg:mt-5"
            v-if="
              !waitingListConfirmation.loading &&
              waitingListConfirmation.status === 1
            "
          >
            <AppBanner orderType="user-host" />
            <section class="flex mt-6 lg:mt-8 gap-3">
              <div
                class="border-2 md:border border-primary rounded-[9px] w-fit p-3 md:px-5 md:py-[13px]"
              >
                <IconHome />
              </div>
              <div
                class="w-full h-12 md:h-[50px] lg:h-[54px] bg-primary flex justify-center items-center gap-1 rounded-lg lg:rounded-[9px]"
              >
                <IconShare color="#ffff" />
                <p class="text-white font-semibold text-base">Bagikan</p>
              </div>
            </section>
          </div> -->
        </div>

        <!-- right sidebar for desktop -->
        <div class="block w-full lg:w-[368px] ml-0 lg:ml-[24px]">
          <div class="lg:hidden border border-[#E9EDEC] mt-6"></div>

          <BannerMerchandise />
          <Article />
        </div>
        <!-- right sidebar for desktop -->
      </div>
    </div>
  </div>
</template>

<script>
import Button from '~/components/atoms/Button';
import { mapActions, mapGetters } from 'vuex';
import Article from '~/components/organisms/RecommendArticle';
import BannerMerchandise from '~/components/organisms/BannerMerchandise';

import MasterService from '~/services/MasterServices.js';
import { unixToIndonesianDate } from '~/helpers/word-transformation';
import { mobileAppLink } from '~/constants/mobile-app-link';
import { getWebviewStatus } from '~/helpers/utils';
import Adsense from '~/components/mollecules/Adsense.vue';
import AppBanner from '../../components/organisms/Confirmation/AppBanner.vue';
import IconHome from '~/components/icons/Home.vue';
import IconShare from '../../components/icons/Share.vue';

export default {
  name: 'ConfirmPage',
  // layout: 'new',
  layout: 'ThankYou',

  components: {
    Button,
    Adsense,
    BannerMerchandise,
    Article,
    AppBanner,
    IconHome,
    IconShare,
  },
  data() {
    return {
      countdown: 7,
      orderType: '',
      MasterService,
      latestArticle: [],
      mobileAppLink,
      isWebView: true,
    };
  },
  watch: {
    // waitingListConfirmation(val) {
    //   if (val.status === 1) {
    //     setInterval(() => {
    //       if (this.countdown > 0) {
    //         this.countdown--;
    //       }
    //     }, 1000);
    //   }
    // },
    // countdown(val) {
    //   if (val === 0) {
    //     this.confirm();
    //   }
    // },
  },
  computed: {
    ...mapGetters({
      dataDetailOrder: 'getDetailOrder',
      waitingListConfirmation: 'getWatingListConfirmation',
    }),
    dataOrder() {
      const order = {
        provider: this.dataDetailOrder.data.provider.name,
        orderNumber: this.dataDetailOrder.data.orderNumber,
        slug: this.dataDetailOrder.data.provider.slug,
        customerName: this.dataDetailOrder.data.customerName,
      };
      return order;
    },
  },
  created() {
    this.resetConfirmation();
  },
  beforeMount() {
    this.isWebView = getWebviewStatus();
  },
  mounted() {
    const {
      type,
      order_uid,
      customer_uid,
    } = this.$router.history.current.query;
    this.MasterService = new MasterService(this);
    this.orderType = type;
    if (order_uid && customer_uid) {
      this.processConfirmation(order_uid, customer_uid);
    }
  },
  methods: {
    ...mapActions({
      getDetailOrder: 'getDetailOrder',
      updateOrderNotes: 'updateOrderNotes',
      resetConfirmation: 'resetConfirmation',
    }),
    unixToIndonesianDate,
    async processConfirmation(orderUid, customerUid) {
      if (!this.dataDetailOrder.data.uid) {
        await this.getDetailOrder(orderUid, customerUid);
      }
      this.confirmWaitingList(orderUid, customerUid);
    },
    confirm() {
      const { provider, orderNumber, customerName } = this.dataOrder;
      let message;
      if (this.orderType == 'pre-order') {
        message = `Halo Admin, saya ${customerName} dengan nomor order ${orderNumber} sudah konfirmasi fix ikut Pre Order ${provider}. Saya tunggu ya follow up dari admin Seakun apabila grup pre order sudah full, terimakasih.`;
      } else {
        message = `Halo Admin, saya ${customerName} dengan nomor order ${orderNumber} sudah konfirmasi ikut menjadi User Host ${provider}. Saya tunggu selama 1 x 24 jam ya agar dipandu dalam proses selanjutnya, terimakasih.`;
      }
      window.location.href = `https://api.whatsapp.com/send?phone=6282124852235&text=${encodeURIComponent(
        message
      )}`;
    },
    async confirmWaitingList(orderUid, customerUid) {
      const payload = {
        orderUid: orderUid,
        customerUid: customerUid,
        notes:
          this.orderType === 'pre-order'
            ? 'Fix ikut pre-order - confirmed by system'
            : 'Fix menjadi user host - confirmed by system',
      };
      this.updateOrderNotes(payload);
    },
    toHomePage() {
      if (this.isWebView) {
        this.$router.push('/webview/digital-products');
      } else {
        this.$router.push('/');
      }
    },
  },
};
</script>

<style scoped>
.bg-box {
  background-color: rgb(252, 254, 254);
}
.slide-up-enter-active {
  transition: all 0.3s ease;
}
.slide-up-enter {
  transform: translateY(-20vh);
  opacity: 0;
}
</style>
