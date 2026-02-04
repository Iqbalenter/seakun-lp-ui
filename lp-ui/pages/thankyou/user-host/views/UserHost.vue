<template>
  <div class="flex flex-col justify-center gap-x-6 w-full">
    <section class="w-full">
      <section
        class="bg-[#E2FCF6] px-[12px] md:px-[31px] pt-0 pb-[8px] md:py-[19px] flex md:flex-row flex-col-reverse justify-between items-center gap-0 md:gap-[16px] rounded-t-xl md:mt-0"
      >
        <div class="mt-[17px] md:mt-0">
          <p
            class="text-center leading-[18px] md:leading-[24px] md:text-left font-semibold text-base text-[14px] md:text-[24px] text-primary"
          >
            Terima Kasih!
          </p>
          <p
            class="text-[12px] leading-[18px] font-medium lg:text-[14px] lg:leading-5 text-justify lg:text-left text-gray-secondary pt-1 md:pt-2"
          >
            Kamu telah melakukan pendaftaran. Karena kamu terdaftar sebagai User
            Host, Admin Seakun.id akan memandu kamu untuk melakukan pendaftaran
            dan pembayaran ke {{ detailOrder.provider.name }}.
            <br />
          </p>
          <p
            class="text-[12px] leading-[18px] font-medium lg:text-[14px] lg:leading-5 text-justify lg:text-left text-gray-secondary pt-1 md:pt-2"
          >
            User Host adalah program Seakun.id untuk memberikan kewenangan ke
            user untuk melakukan administrasi ke provider tertentu. Administrasi
            tersebut bisa berupa pendaftaran atau melakukan payment ke provider
            tersebut.
            <nuxt-link
              class="text-blue-500"
              to="/info/user-host"
              target="_blank"
              >Baca ketentuan User Host.</nuxt-link
            >
          </p>
        </div>
        <img
          src="/images/thankyou/thank-you-3.svg"
          alt="thankyou"
          class="w-[136px] md:w-[144px] -mt-[60px] -mb-2 md:mb-0 md:mt-0 shrink-0"
        />
      </section>
      <section
        class="bg-[#F6FFFD] border border-[#E2FCF6] px-[12px] lg:px-[29px] py-[10px] lg:py-[16px] rounded-b-xl"
      >
        <div>
          <p class="font-semibold text-sm md:text-lg">Detail Pesanan</p>
          <div>
            <template>
              <OrderCard :order="detailOrder" />
            </template>
          </div>
        </div>
        <div class="mt-[16px] lg:mt-[20px]">
          <div
            class="flex justify-between items-center text-xs md:text-sm text-gray-secondary font-semibold"
          >
            <p class="text-[12px] lg:text-[14px]">Harga</p>
            <p class="text-primary text-[12px] lg:text-[14px]">
              {{ currencyFormat(detailOrder.payment.totalPrice) }}
            </p>
          </div>

          <div
            v-if="userHostProcedure"
            class="my-[17px] lg:my-[20px] bg-[#E2FCF6] rounded-[12px] pl-[12px] pr-[20px] lg:px-[24px] py-[22px] lg:py-[24px]"
          >
            <h3
              class="text-center text-[14px] md:text-[22px] leading-[32px] font-semibold mb-[16px]"
            >
              Prosedur
            </h3>
            <div
              v-for="(flow, id) in userHostProcedureSub"
              :key="id"
              class="mb-[18px] lg:mb-[24px] relative z-20"
            >
              <div class="flex space-x-2 md:space-x-3 items-start">
                <div class="flex flex-col justify-center space-y-2">
                  <div
                    class="w-[21px] h-[21px] md:w-[24px] md:h-[24px] bg-[#52AF9C] rounded-full flex items-center justify-center text-white text-xs md:text-sm m-0"
                  >
                    <p class="m-0 mt-[2px]">
                      {{ id + 1 }}
                    </p>
                  </div>
                </div>
                <div>
                  <p
                    class="font-medium text-[12px] lg:text-[16px] leading-[20px]"
                  >
                    {{ flow }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div
        class="flex bg-[#FFC8011A] border border-[#FFC8011A]/10 rounded-[8px] pl-[7px] py-[7px] md:pl-[12px] md:py-[12px] pr-[16px] md:pr-[31px] gap-2 object-top mt-[24px] lg:mt-[20px]"
      >
        <img
          class="h-[20px] mt-[1px]"
          src="/images/thankyou/info-outline.svg"
          width="20"
          height="20"
        />
        <p
          class="text-[#2d2d2d] opacity-80 text-[12px] lg:text-[14px] leading-[20px] lg:leading-[22px] text-justify lg:text-left font-medium"
        >
          Apabila kamu setuju menjadi User Host dan mengerti prosedur sebagai
          User Host, lakukan konfirmasi dengan klik tombol di bawah. Konfirmasi
          ini bertujuan untuk memasukkan nama dan data diri kamu pada grup yang
          available secara sistematis sebagai User Host.
        </p>
      </div>
      <AppBanner
        orderType="user-host"
        class="mt-4"
        textClass="text-xs lg:text-sm !leading-[22px]"
      />
      <Button
        label="Konfirmasi ikut sebagai User Host"
        @click="confirm()"
        class="w-full bg-green-seakun text-white mt-[30px] py-[12px] text-[14px] md:text-[16px] rounded-t-full"
      />
    </section>
  </div>
</template>

<script>
import Button from '~/components/atoms/Button';
import OrderCard from './OrderCard.vue';
import { currencyFormat } from '~/helpers/word-transformation.js';
import ZapOrderCard from '../../../../components/mollecules/ZapOrderCard.vue';
import SekurbanOrderCard from '../../../../components/mollecules/SekurbanOrderCard.vue';
import AppBanner from '~/components/organisms/Confirmation/AppBanner.vue';

export default {
  name: 'thankyou-page',
  components: {
    Button,
    OrderCard,
    SekurbanOrderCard,
    ZapOrderCard,
    AppBanner,
  },
  props: {
    detailOrder: {
      type: Object,
      default: {},
      required: true,
    },
    userHostProcedure: {
      type: Array,
      default: () => [],
      required: true,
    },
  },
  data() {
    return {
      currencyFormat,
      bannerTIPWidth: '',
      bannerTIPSrc: '',
      userHostProcedureSub: [],
      isShowLotteryBanner: false,
      selectedOrder: null,
    };
  },
  computed: {},
  mounted() {
    console.log(this.detailOrder);
    this.handleBannerTIPWidth();
    window.addEventListener('resize', this.handleBannerTIPWidth);
    if (
      this.userHostProcedure.length > 0 &&
      typeof this.userHostProcedure[0] == 'string'
    ) {
      this.userHostProcedureSub = this.userHostProcedure;
    } else {
      const dataFilter = this.userHostProcedure.filter((item) =>
        item.name
          .toLowerCase()
          .includes(this.detailOrder.provider.package.name.toLowerCase())
      );
      console.log(dataFilter);
      this.userHostProcedureSub = dataFilter[0]?.flow;
    }
  },
  methods: {
    confirm() {
      const { order_uid, customer_uid } = this.$router.history.current.query;
      this.$router.push(
        `/confirmation?type=user-host&order_uid=${order_uid}&customer_uid=${customer_uid}`
      );
    },
    toHomePage() {
      this.$router.push('/');
    },
    toSekurbanPage() {
      this.$router.push('/sekurban');
    },
    toTipPage() {
      this.$router.push('/tip');
    },
    handleBannerTIPWidth() {
      if (process.client) {
        if (window.innerWidth < 425) {
          this.bannerTIPWidth = 'h-[99px]';
          this.bannerTIPSrc = '/images/general-gift/send-tip.webp';
        } else if (window.innerWidth < 600) {
          this.bannerTIPSrc = '/images/general-gift/send-tip2.webp';
          this.bannerTIPWidth = 'h-[150px]';
        } else if (window.innerWidth < 1024) {
          this.bannerTIPSrc = '/images/general-gift/send-tip2.webp';
          this.bannerTIPWidth = 'h-[170px]';
        } else {
          this.bannerTIPWidth = 'h-[170px]';
          this.bannerTIPSrc = '/images/general-gift/send-tip2.webp';
        }
      }
    },
  },
};
</script>
