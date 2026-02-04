<template>
  <div class="bg-[#ffff]">
    <NavbarProvider
      @toggleMenu="onToggleNavbarMenu"
      @clickShare="onClickShare"
    />
    <div
      v-if="isOpenMenu"
      class="fixed z-40 top-0 left-0 w-full h-screen bg-black/40"
    ></div>
    <div class="pt-20 px-[20px] md:w-full md:container pb-28">
      <div class="flex items-center ">
        <Breadcrumb
          :text="order?.product?.name"
          :sub="['Checkout', 'Payment Success']"
          linkHome="/merchandise"
          classText="line-clamp-1	text-[12px] leading-[14px] md:text-[14px] md:leading-[16px]"
        />
      </div>
      <div class="block lg:flex gap-5 mt-4">
        <div class="md:w-[752px] mb-8">
          <div
            class="flex items-end bg-[#E6FFCC] border border-[#D1F8A7] px-5 rounded-lg gap-4"
          >
            <div>
              <img
                src="/images/merchandise/success.webp"
                alt=""
                class="w-[50px] h-[56px] md:w-[70px] md:h-[78px] object-contain"
              />
            </div>

            <div class="py-[20px] md:py-[27px]">
              <div
                class="text-[#2B6252] text-[12px] md:text-[16px] font-bold leading-[13px] md:leading-[19px]"
              >
                Terima Kasih! Pesanan Kamu Berhasil
              </div>
              <div
                class="font-medium text-[11px] md:text-[14px] leading-[13px] md:leading-[16px] text-[#2B6252] mt-1 md:mt-2"
              >
                Pesanan sedang diproses.
              </div>
            </div>
          </div>
          <div class="mt-6">
            <div
              class="font-medium text-[14px] md:text-[16px] leading-[23px] md:leading-[26px]"
            >
              Detail Pesanan
            </div>
            <div
              class="border rounded-[11px] border-[#08A081] py-3 pl-3 md:py-5 md:pl-5 pr-[10px] mt-2"
              v-if="!isLoadingDataOrder"
            >
              <div class="flex justify-between w-full">
                <div class="flex gap-3 w-full">
                  <div
                    class="border rounded-lg border-[#DCE1E0] flex items-center justify-center w-[50px] h-[50px] md:w-[90px] md:h-[90px]"
                  >
                    <img
                      :src="order.product.productVariant.iconUrl"
                      alt=""
                      class="w-[50px] h-[37px] md:w-[80px] md:h-[60px] object-contain"
                    />
                  </div>
                  <div class="w-full">
                    <div
                      class="bg-[#D2F4ED] rounded-xl py-1 px-2 md:py-[7px] md:px-[14.01px] font-medium md:leading-[14.44px] text-[10px] md:text-xs h-7 text-[#08A081] md:hidden inline-flex items-center justify-center"
                    >
                      {{ order.orderNumber }}
                    </div>
                    <div
                      class="font-medium md:font-bold text-[12px] md:text-[14px] leading-[19px] md:leading-[18px] mt-2"
                    >
                      {{ order.product.name }}
                    </div>
                    <div class="flex gap-2 mt-2 md:mt-3">
                      <div
                        class="bg-[#E1F7F2] h-[22px] text-[12px] md:text-[14px] rounded-2xl font-medium leading-[19px] md:leading-[23px] items-center justify-center border border-[#08A08180] px-[8px]"
                      >
                        {{ order.product.productVariant.name }}
                      </div>
                      <div
                        class="bg-[#E1F7F2] h-[22px] text-[12px] md:text-[14px] rounded-2xl font-medium leading-[19px] md:leading-[23px] items-center justify-center border border-[#08A08180] px-[11px]"
                      >
                        {{ order.product.productVariant.variantSize.size }}
                      </div>
                    </div>
                    <div class="flex gap-2 items-center mt-3 md:mt-2">
                      <div
                        class="font-bold text-[12px] md:text-[16px] text-[#08A081] leading-[26px]"
                      >
                        {{
                          currencyFormat(
                            order.items[0].price * order.items[0].quantity
                          )
                        }}
                      </div>
                      <div
                        class="bg-[#D0CACA] rounded-full w-[3px] h-[3px]"
                      ></div>
                      <div
                        class="text-[11px] md:text-xs leading-[19px] text-[#66738F] font-normal"
                      >
                        {{ wordingItems }}
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  class="bg-[#D2F4ED] rounded-2xl py-[7px] px-[14.01px] font-medium leading-[14.44px] text-xs h-7 text-[#08A081] hidden md:block"
                >
                  {{ order.orderNumber }}
                </div>
              </div>
              <div
                class="border-[1.17px] border-[#E5E5E580] mt-3 md:mt-4"
              ></div>
              <div class="flex justify-between mt-[10px] md:mt-[15.54px]">
                <div
                  class="text-[12px] md:text-[14px] leading-[16.8px] font-normal"
                >
                  Status Pesanan
                </div>
                <div class="flex items-center justify-center gap-1">
                  <div
                    class="text-[12px] md:text-[14px] leading-[16.8px] font-semibold text-[#08A081]"
                  >
                    {{ order.statusDetail.value }}
                  </div>
                  <img
                    src="/images/merchandise/package-box.svg"
                    alt=""
                    class="h-[18px] w-[18px] md:h-5 md:w-5"
                  />
                </div>
              </div>
            </div>
          </div>
          <div class="mt-5" v-if="!isLoadingDataOrder">
            <div
              class="font-medium text-[14px] leading-[23px] md:text-[16px] md:leading-[26px]"
            >
              Detail Pembayaran
            </div>
            <div class="flex justify-between mt-2">
              <div
                class="font-normal text-[12px] leading-[19.8px] md:text-[14px] md:leading-[23px] text-[#66738F]"
              >
                Metode Pembayaran
              </div>
              <div
                class="font-normal text-[12px] leading-[19.8px] md:text-[14px] md:leading-[23px] text-[#66738F]"
              >
                {{ order.payment.paymentMethod }}
              </div>
            </div>

            <div class="border-[1.17px] border-[#E5E5E580] mt-1 md:mt-2"></div>
            <div class="flex justify-between mt-2">
              <div
                class="font-normal text-[12px] leading-[19.8px] md:text-[14px] md:leading-[23px] text-[#66738F]"
              >
                Subtotal Harga Barang
              </div>
              <div
                class="font-normal text-[12px] leading-[19.8px] md:text-[14px] md:leading-[23px] text-[#66738F]"
              >
                {{
                  currencyFormat(order.items[0].price * order.items[0].quantity)
                }}
              </div>
            </div>
            <div class="flex justify-between mt-2">
              <div
                class="font-normal text-[12px] leading-[19.8px] md:text-[14px] md:leading-[23px] text-[#66738F]"
              >
                Total Ongkos Kirim
              </div>
              <div
                class="font-normal text-[12px] leading-[19.8px] md:text-[14px] md:leading-[23px] text-[#66738F]"
              >
                {{ currencyFormat(order.payment.courierCost) }}
              </div>
            </div>
            <div class="flex justify-between mt-2">
              <div
                class="font-medium text-[14px] leading-[19.8px] md:text-[16px] md:leading-[23px]"
              >
                Total Belanja
              </div>
              <div
                class="font-medium text-[14px] leading-[19.8px] md:text-[16px] md:leading-[23px]"
              >
                {{
                  currencyFormat(
                    order.items[0].price * order.items[0].quantity +
                      order.payment.courierCost
                  )
                }}
              </div>
            </div>
          </div>
          <div class="mt-7 flex gap-3">
            <Button
              add-class="!p-3 w-[48px] h-[48px]"
              content-class="!w-[24px] !h-[24px]"
              variant="secondary"
              @click="onClickShare"
            >
              <img
                class="!w-[24px] !h-[24px]"
                src="/images/icon/share.svg"
                alt="loading"
            /></Button>
            <Button
              add-class="!w-[48px] !h-[48px] md:!w-full text-base text-white bg-primary !p-[12px] md:py-[10px] text-center font-bold flex justify-center items-center "
              content-class="!w-[24px] !h-[24px]  md:!w-full  md:!h-full "
              variant="secondary"
              @click="orderMerchan(order.product.permalink)"
            >
              <img
                src="/images/merchandise/tabler_shopping-bag.svg"
                alt=""
                class="!w-[24px] !h-[24px] md:hidden"
              />
              <span class="hidden md:block !m-0">Beli Lagi</span></Button
            >
            <Button
              add-class="w-full text-base text-white bg-primary py-[10px] text-center font-bold"
              content-class="flex justify-center items-center gap-1"
              @click="detailPesanan"
            >
              <span class="!m-0">Lihat Detail Pesanan</span></Button
            >
          </div>
        </div>
        <!-- right sidebar for desktop -->
        <div class="block w-full lg:w-[352px] ml-0 lg:ml-[24px]">
          <div class="md:hidden border border-[#E9EDEC] mb-8"></div>
          <!--start banner tip temporary -->
          <div class="sticky top-[50px] md:top-[75px] mb:0 lg:mb-[12px]">
            <img
              v-if="bannerTIPSrc != ''"
              class="cursor-pointer min-w-full rounded-lg h-[69px]"
              :class="bannerTIPWidth"
              :src="bannerTIPSrc"
              src="/images/general-gift/tip.svg"
              alt="tips banner"
              @click="toTipPage"
            />
          </div>
          <!-- end banner tip temporary -->
          <Article />
        </div>
        <!-- right sidebar for desktop -->
      </div>
    </div>
    <ModalShare
      :is-show="isShowModalShare"
      @onClose="isShowModalShare = !isShowModalShare"
      :merchandise="order?.product"
    />
  </div>
</template>
<script>
// import Article from './views/Article.vue';
import NavbarProvider from '~/components/mollecules/NavbarProvider.vue';
import Article from '~/components/organisms/RecommendArticle';
import Button from '~/components/atoms/Button.vue';
import { currencyFormat, getItemWording } from '~/helpers/word-transformation';
import Breadcrumb from '~/components/atoms/Breadcrumb.vue';
import MerchandiseServices from '~/services/MerchandiseServices';
import ModalShare from './modal-share.vue';
export default {
  name: 'CheckoutSuccess',
  components: {
    Article,
    NavbarProvider,
    Button,
    Breadcrumb,
    ModalShare,
  },
  data: () => ({
    getItemWording,
    MerchandiseServices,
    isShowModalShare: false,
    result: false,
    dataOrders: [],
    order: null,
    bannerTIPWidth: '',
    bannerTIPSrc: '',
    isLoadingDataOrder: true,
    totalTransfer: null,
    transferAmount: null,
    mainOrder: {},
    isOpenMenu: false,
  }),
  mounted() {
    console.log('mounted');
    this.handleBannerTIPWidth();
    window.addEventListener('resize', this.handleBannerTIPWidth);
    this.fetchMerchandise();
  },
  computed :{
    wordingItems(){
      if(this.order){
        console.log(this.order)
        return getItemWording(this.order.items[0].quantity)
      } 
      else {
        return getItemWording(0)

      }
    }
  },
  methods: {
    async fetchMerchandise() {
      try {
        const customerUid = this.$cookies.get('customerUid');
        const params = {
          orderUid: this.$route.query.id,
          customerUid: customerUid,
        };
        this.MerchandiseServices = new MerchandiseServices(this);
        const datas = await this.MerchandiseServices.getOrderDetail(
          this.$route.query.id
        );
        console.log(datas);
        if (datas && datas.data && datas.data.data) {
          if (datas.data.data.statusDetail.value != 'Paid') {
            this.$alert.show({
              status: 'error',
              message: 'Sedang diproses',
            });
            setTimeout(
              function () {
                this.$router.push('/');
              }.bind(this),
              3000
            );
          }
          this.order = datas.data.data;
          this.isLoadingDataOrder = false;
          console.log(this.order.items[0].price);
          console.log(this.order.items[0].quantity);
          console.log(this.order.payment.courierCost);
          console.log(
            this.order.items[0].price * this.order.items[0].quantity +
              this.order.payment.courierCost
          );
        } else {
          console.error('Data order tidak valid:', datas);
        }
      } catch (error) {
        console.error('Gagal mengambil data merchandise:', error);
        this.$alert.show({
          status: 'error',
          message: 'Order Anda Tidak Ditemukan',
        });
        setTimeout(
          function () {
            this.$router.push('/');
          }.bind(this),
          3000
        );
      }
    },
    currencyFormat,
    onToggleNavbarMenu(isOpen) {
      this.isOpenMenu = isOpen;
    },
    async onClickShare() {
      this.isShowModalShare = true;
    },
    toHomePage() {
      this.$router.push('/');
    },
    toTipPage() {
      this.$router.push('/tip');
    },
    handleBannerTIPWidth() {
      if (process.client) {
        if (window.innerWidth < 425) {
          this.bannerTIPWidth = 'h-[99px]';
          this.bannerTIPSrc = '/images/general-gift/tip-2.svg';
        } else if (window.innerWidth < 600) {
          this.bannerTIPSrc = '/images/general-gift/tip-2.svg';
          this.bannerTIPWidth = 'h-[150px]';
        } else if (window.innerWidth < 1024) {
          this.bannerTIPSrc = '/images/general-gift/tip.svg';
          this.bannerTIPWidth = 'h-[170px]';
        } else {
          this.bannerTIPWidth = 'h-[170px]';
          this.bannerTIPSrc = '/images/general-gift/tip.svg';
        }
      }
    },
    detailPesanan() {
      this.$router.push(
        '/user/merchandise/details?uid=' + this.$route.query.id
      );
    },
    orderMerchan(permalink) {
      this.$router.push('/merchandise/' + permalink);
    },
    onClickShare() {
      console.log('share click');
      this.isShowModalShare = true;
    },
  },
};
</script>
<style></style>