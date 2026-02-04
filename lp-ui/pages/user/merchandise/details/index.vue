<template>
  <main class="mt-8 md:mt-0">
    <OrderDetailsLoading v-if="isLoading" />
    <div
      class="bg-white rounded-xl pb-10"
      style="box-shadow: 0px 2px 10px 0px rgba(158, 161, 182, 0.1)"
      v-else
    >
      <HeaderDetails />

      <main class="px-6">
        <div class="mt-5 space-y-5">
          <div class="mt-5 space-y-5">
            <div>
              <div
                class="font-medium md:font-semibold text-[14px] leading-[23px] md:text-[16px] md:leading-[23px] text-[#08A081] mb-2 md:mb-3"
              >
                Status Pesanan
              </div>
              <!-- Versi Desktop -->
              <div class="hidden sm:flex items-center px-[12px]">
                <div
                  v-for="(step, index) in statuses"
                  :key="index"
                  class="flex items-center"
                >
                  <div class="relative">
                    <div
                      :class="[
                        'flex items-center justify-center w-10 h-10 rounded-full z-20',
                        currentStatus >= index
                          ? 'bg-[#08A081]  text-white'
                          : 'bg-[#FFFFFF] border border-[#C0DDD4] text-gray-500',
                      ]"
                    >
                      <img :src="step.icons" :alt="step.name" class="w-4 h-4" />
                    </div>
                    <div
                      class="absolute left-1/2 transform -translate-x-1/2 top-full mt-3 text-center text-sm text-[#A6C1B8] whitespace-nowrap leading-[23px]"
                      :class="[
                        currentStatus >= index ? '!text-[#08A081]' : '',
                        currentStatus != index
                          ? 'lg:opacity-100 sm:opacity-0'
                          : '',
                      ]"
                    >
                      {{ step.name }}
                    </div>
                  </div>
                  <div
                    v-if="index + 1 < statuses.length"
                    class="h-[1px] sm:w-[60px] md:w-[40px] lg:w-[85px] xl:w-[107px]"
                    :class="[
                      currentStatus > index
                        ? 'bg-[#08A081] '
                        : 'bg-[#A0A3BD4D]',
                    ]"
                  ></div>
                </div>
              </div>

              <!--  <div
                class="hidden md:grid grid-cols-6 items-center relative gap-4 w-full"
              >
                <div
                  v-for="(status, index) in statuses"
                  :key="status.id"
                  :class="[
                    'flex flex-col items-center relative z-20',
                    index === 0 ? 'lg:justify-self-start' : '',
                    index === statuses.length - 1 ? 'lg:justify-self-end' : '',
                  ]"
                >
                  <div
                    v-if="
                      index === 0 ||
                      (index !== 0 && index !== statuses.length - 1)
                    "
                    class="absolute top-1/3 left-1/2 right-0 h-1  z-10 transform -translate-y-1/2 md:w-[158%]"
                    :class="[currentStatus > index ? '!bg-[#08A081] ' : '#A0A3BD4D']"
                  ></div>
                  <div
                    v-if="
                      index === statuses.length - 1 ||
                      (index !== 0 && index !== statuses.length - 1)
                    "
                    :class="[currentStatus >= index ? '!bg-[#08A081] ' : '']"
                    class="absolute top-1/3 left-0 right-1/2 h-1 #A0A3BD4D z-10 transform -translate-y-1/2 md::w-[120%]"
                  ></div>
                  <div
                    :class="[
                      'flex items-center justify-center w-10 h-10 rounded-full z-20',
                      currentStatus >= index
                        ? 'bg-[#08A081]  text-white'
                        : 'bg-[#FFFFFF] border border-[#C0DDD4] text-gray-500',
                    ]"
                  >
                    <img
                      :src="status.icons"
                      :alt="status.name"
                      class="w-4 h-4"
                    />
                  </div>
                  <div
                    class="text-center text-sm text-[#A6C1B8] whitespace-nowrap overflow-visible leading-[23px]"
                    :class="[
                      currentStatus >= index ? '  !text-[#08A081]' : '',
                      currentStatus != index
                        ? 'lg:opacity-100  md:opacity-0'
                        : '',
                    ]"
                  >
                    {{ status.name }}
                  </div>
                </div>
              </div> -->
              <div class="sm:hidden flex justify-center w-full">
                <div>
                  <div class="flex items-center w-full mt-2 gapMobile">
                    <div
                      class="flex flex-col items-center relative z-20 h-[60px]"
                    >
                      <div
                        class="flex items-center justify-center w-8 h-8 rounded-full relative text-white"
                        :class="[
                          currentStatus >= 0
                            ? 'bg-[#08A081]  text-white'
                            : 'bg-[#FFFFFF] border border-[#C0DDD4] text-gray-500',
                        ]"
                      >
                        <Rectangle1
                          :stroke="currentStatus > 0 ? '#08A081' : '#A0A3BD4D'"
                          class="absolute left-7 w-[110px] z-10"
                          style="z-index: -1"
                        />

                        <img
                          src="/images/order-details/icons/payment-settings.svg"
                          alt="name"
                          class="w-4 h-4 z-20"
                        />
                      </div>
                      <div
                        class="text-center text-[10px] whitespace-nowrap overflow-visible leading-[16px] !text-[#08A081] mt-3"
                      >
                        Checkout
                      </div>
                    </div>
                    <div
                      class="flex flex-col items-center relative z-20 h-[60px]"
                    >
                      <div
                        class="flex items-center justify-center w-8 h-8 rounded-full relative bg-[#08A081] text-white"
                        :class="[
                          currentStatus >= 1
                            ? 'bg-[#08A081]  text-white'
                            : 'bg-[#FFFFFF] border border-[#C0DDD4] text-gray-500',
                        ]"
                      >
                        <Rectangle2
                          :stroke="currentStatus > 1 ? '#08A081' : '#A0A3BD4D'"
                          class="absolute left-[22px] z-10 w-[98px]"
                          style="z-index: -1"
                        />

                        <img
                          src="/images/order-details/icons/progress-clock.svg"
                          alt="name"
                          class="w-4 h-4 z-20"
                        />
                      </div>
                      <div
                        class="text-center text-[10px] whitespace-nowrap overflow-visible leading-[16px] !text-[#08A081] mt-3"
                      >
                        Menunggu Konfirmasi
                      </div>
                    </div>
                    <div
                      class="flex flex-col items-center relative z-20 h-[60px]"
                    >
                      <div
                        class="flex items-center justify-center w-8 h-8 rounded-full relative text-white"
                        :class="[
                          currentStatus >= 2
                            ? 'bg-[#08A081]  text-white'
                            : 'bg-[#FFFFFF] border border-[#C0DDD4] text-gray-500',
                        ]"
                      >
                        <Rectangle3
                          :stroke="currentStatus > 2 ? '#08A081' : '#A0A3BD4D'"
                          class="absolute left-[6sspx] top-[14px] w-[65px] h-[89px] z-10"
                          style="z-index: -1"
                        />

                        <img
                          src="/images/order-details/icons/package-box.svg"
                          alt="name"
                          class="w-4 h-4 z-20"
                        />
                      </div>
                      <div
                        class="text-center text-[10px] whitespace-nowrap overflow-visible leading-[16px] !text-[#08A081] mt-3"
                      >
                        Diproses
                      </div>
                    </div>
                  </div>
                  <div class="flex items-center w-full mt-7 gapMobile">
                    <div class="flex flex-col items-center relative z-20">
                      <div
                        class="flex items-center justify-center w-8 h-8 rounded-full relative text-white"
                        :class="[
                          currentStatus >= 5
                            ? 'bg-[#08A081]  text-white'
                            : 'bg-[#FFFFFF] border border-[#C0DDD4] text-gray-500',
                        ]"
                      >
                        <Rectangle5
                          :stroke="currentStatus >= 5 ? '#08A081' : '#A0A3BD4D'"
                          class="absolute left-7 w-[75px] z-10"
                          style="z-index: -1"
                        />
                        <img
                          src="/images/order-details/icons/check-circle.svg"
                          alt="name"
                          class="w-4 h-4 z-20"
                        />
                      </div>

                      <div
                        class="text-center text-[10px] whitespace-nowrap overflow-visible leading-[16px] !text-[#08A081] mt-3"
                      >
                        Selesai
                      </div>
                    </div>
                    <div class="flex flex-col items-center relative z-20">
                      <div
                        class="flex items-center justify-center w-8 h-8 rounded-full relative text-white"
                        :class="[
                          currentStatus >= 4
                            ? 'bg-[#08A081]  text-white'
                            : 'bg-[#FFFFFF] border border-[#C0DDD4] text-gray-500',
                        ]"
                      >
                        <Rectangle4
                          :stroke="currentStatus >= 4 ? '#08A081' : '#A0A3BD4D'"
                          class="absolute left-[30px] z-10"
                          style="z-index: -1"
                        />

                        <img
                          src="/images/order-details/icons/delivery.svg"
                          alt="name"
                          class="w-4 h-4 z-20"
                        />
                      </div>
                      <div
                        class="text-center text-[10px] whitespace-nowrap leading-[16px] !text-[#08A081] mt-3"
                      >
                        Tiba di Tujuan
                      </div>
                    </div>
                    <div class="flex flex-col items-center z-20">
                      <div
                        :class="[
                          currentStatus >= 3
                            ? 'bg-[#08A081]  text-white'
                            : 'bg-[#FFFFFF] border border-[#C0DDD4] text-gray-500',
                        ]"
                        class="flex items-center justify-center w-8 h-8 rounded-full relative text-white"
                      >
                        <img
                          src="/images/order-details/icons/shipping-fast.svg"
                          alt="name"
                          class="w-4 h-4 z-20"
                        />
                      </div>
                      <div
                        class="text-center text-[10px] whitespace-nowrap overflow-visible leading-[16px] !text-[#08A081] mt-3"
                      >
                        Dalam Pengiriman
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                class="border-[1.17px] border-[#E5E5E580] mt-4 sm:mb-5 sm:mt-[55px]"
              ></div>
            </div>

            <div>
              <OrderDetails :order-details="dataOrderDetails" />
            </div>
            <div
              v-if="
                dataOrderDetails.statusDetail.value !==
                  'Waiting For Follow-up' &&
                dataOrderDetails.statusDetail.value !== 'Registered' &&
                dataOrderDetails.statusDetail.value !==
                  'Waiting For Confirmation'
              "
            >
              <div
                class="font-medium text-[14px] leading-[23px] md:text-[16px] md:leading-[26px] text-[#08A081] mt-5"
              >
                Estimasi Pengiriman
              </div>
              <div
                class="text-[12px] leading-[19px] md:text-[14px] md:leading-[23px] mt-1"
              >
                Pesanan akan dikirim dalam
                {{ dataOrderDetails.courierEtd }} hari kerja.
              </div>
              <div
                class="text-[12px] leading-[19px] md:text-[14px] md:leading-[23px] font-normal mt-1"
              >
                {{ dataOrderDetails.courierCompany.toUpperCase() }} -
                {{ dataOrderDetails.courierService }}.
              </div>
              <div
                class="flex gap-[5.5px] items-center justify-between mt-1"
                v-if="dataOrderDetails.shipment.shippingDate"
              >
                <div
                  class="text-[12px] leading-[19px] md:text-[14px] md:leading-[23px] font-normal text-[#08A081]"
                >
                  Nomor resi:
                  {{ dataOrderDetails.shipment.shippingTrackingNumber }}
                </div>
                <CopyIcon
                  class="w-[14px] h-[14px] md:w-[15px] md:h-[15px] cursor-pointer"
                  @click="
                    clickCopyHandler(
                      dataOrderDetails.shipment.shippingTrackingNumber
                    )
                  "
                />
              </div>
              <div class="flex gap-[5.5px] items-center mt-1" v-else>
                <img
                  src="/images/order-details/icons/info.svg"
                  alt=""
                  class="w-[13px] h-[13px] md:w-[15px] md:h-[15px]"
                />

                <div
                  class="text-[12px] leading-[19px] md:text-[14px] md:leading-[23px] font-normal text-[#08A081]"
                >
                  Nomor resi akan tersedia setelah pesanan dikirim.
                </div>
              </div>
              <div
                class="my-5 border-[1.17px] border-[#E5E5E580] border-solid"
              ></div>
              <div
                class="font-medium text-[14px] leading-[23px] md:text-[16px] md:leading-[26px] text-[#08A081]"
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
                  {{ dataOrderDetails.payment.paymentMethod }}
                </div>
              </div>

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
                    currencyFormat(
                      dataOrderDetails.items[0].price *
                        dataOrderDetails.items[0].quantity
                    )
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
                  {{ currencyFormat(dataOrderDetails.payment.courierCost) }}
                </div>
              </div>

              <div class="flex justify-between mt-2">
                <div
                  class="font-normal text-[12px] leading-[19.8px] md:text-[14px] md:leading-[23px] text-[#66738F]"
                >
                  Biaya Transfer
                </div>
                <div
                  class="font-normal text-[12px] leading-[19.8px] md:text-[14px] md:leading-[23px] text-[#66738F]"
                >
                  {{ currencyFormat(dataOrderDetails.payment.transferFee) }}
                </div>
              </div>
              <div class="flex justify-between mt-2">
                <div
                  class="font-medium text-[14px] leading-[19.8px] md:text-[16px] md:leading-[23px] text-[#08A081]"
                >
                  Total Belanja
                </div>
                <div
                  class="font-medium text-[14px] leading-[19.8px] md:text-[16px] md:leading-[23px] text-[#08A081]"
                >
                  {{ currencyFormat(dataOrderDetails.payment.payment) }}
                </div>
              </div>
            </div>
          </div>

          <div
            class="mt-8"
            v-if="
              dataOrderDetails.statusDetail.value == 'Registered' ||
              dataOrderDetails.statusDetail.value == 'Pending'
            "
          >
            <PaymentButton :orderDetails="dataOrderDetails" />
          </div>
        </div>
      </main>
    </div>
  </main>
</template>

<script>
import CopyIcon from '~/assets/images/icon/copy.svg?inline';

import MerchandiseServices from '~/services/MerchandiseServices';
import HeaderDetails from './components/header-details.vue';
import OrderDetails from './components/order-details.vue';
import OrderDetailsLoading from './components/order-details-loading.vue';
import PaymentButton from './components/payment-button.vue';
import { currencyFormat } from '~/helpers';
import Rectangle1 from '~/assets/images/icon/Rectangle-1.svg?inline';
import Rectangle2 from '~/assets/images/icon/Rectangle-2.svg?inline';
import Rectangle3 from '~/assets/images/icon/Rectangle-3.svg?inline';
import Rectangle4 from '~/assets/images/icon/Rectangle-4.svg?inline';
import Rectangle5 from '~/assets/images/icon/Rectangle-5.svg?inline';

export default {
  layout: 'profile',
  components: {
    HeaderDetails,
    CopyIcon,
    Rectangle1,
    Rectangle2,
    Rectangle3,
    Rectangle4,
    Rectangle5,
    OrderDetails,
    OrderDetailsLoading,
    PaymentButton,
  },
  data() {
    return {
      currencyFormat,
      MerchandiseServices,
      isLoading: true,
      dataOrderDetails: null,
      currentStatus: 3,
      statuses: [
        {
          id: '1',
          name: 'Checkout',
          icons: '/images/order-details/icons/payment-settings.svg',
        },
        {
          id: '2',
          name: 'Menunggu Konfirmasi',
          icons: '/images/order-details/icons/progress-clock.svg',
        },
        {
          id: '3',
          name: 'Diproses',
          icons: '/images/order-details/icons/package-box.svg',
        },
        {
          id: '4',
          name: 'Dalam Pengiriman',
          icons: '/images/order-details/icons/shipping-fast.svg',
        },
        {
          id: '5',
          name: 'Tiba di Tujuan',
          icons: '/images/order-details/icons/delivery.svg',
        },
        {
          id: '6',
          name: 'Selesai',
          icons: '/images/order-details/icons/check-circle.svg',
        },
      ],
    };
  },
  mounted() {
    this.MerchandiseServices = new MerchandiseServices(this);

    const { uid } = this.$route.query;
    const customerUid = this.$cookies.get('customerUid');

    const params = {
      orderUid: uid,
      customerUid: customerUid,
    };
    this.getOrder(uid);
  },
  methods: {
    async getOrder(uid) {
      this.isLoading = true;
      const { MerchandiseServices } = this;
      try {
        const fetchGetOrderDetail = await MerchandiseServices.getOrderDetail(
          uid
        );
        if (fetchGetOrderDetail) {
          this.dataOrderDetails = fetchGetOrderDetail.data.data;
          this.currentStatus = this.dataOrderDetails.statusDetail.refId - 1;
          // this.currentStatus = 1;
        }
      } catch (error) {}
      this.isLoading = false;
    },
    clickCopyHandler(value) {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(value).then(
          () => {
            this.$alert.show({
              status: 'success',
              message: `Resi berhasil disalin`,
            });
          },
          (err) => console.log(err)
        );
      } else {
        this.fallbackCopyText(name, value);
      }
    },
  },
};
</script>

<style scoped>
.gapMobile {
  gap: 48px;
}

@media only screen and (max-width: 321px) {
  .gapMobile {
    gap: 18px;
  }
}
</style>