<template>
  <div
    ref="paymentPage"
    class="container-payment font-config--rounded"
    :class="[{ 'pt-6 lg:pt-7': !isWebview }]"
    :style="{ marginBottom: `${paymentBarHeight}px` }"
  >
    <div
      class="flex flex-col lg:flex-row items-start gap-6 lg:gap-8 w-full"
      :class="{ 'pt-6 lg:pt-11': !isWebview }"
    >
      <section class="w-full">
        <BannerConfirmation />
        <CustomerDetail
          :isLoading="isLoadingPayment"
          :orderDetail="detailOrder"
        />
        <OrderList
          :isLoading="isLoadingPayment"
          :isOrderExtended="isOrderExtended"
          @changeDuration="getDetailVariant"
          :orderData="orderData"
          @onChecked="onCheckedOrder"
        />
        <OrderCardRekafin
          v-if="rekafinAdditionalOrder?.length > 0 && isOrderExtended"
          :isLoading="isLoadingPayment"
          :isOrderExtended="isOrderExtended"
          :orderList="rekafinAdditionalOrder"
          @deleteRekafinOrder="deleteRekafinOrder"
        />

        <BannerInformationNetflix
          v-if="isNetflixReguler"
          class="mt-4"
          className="!text-sm lg:!text-base leading-5 md:leading-6 text-main"
        />

        <PaymentMethod
          :method-list="paymentMethods"
          :selected-method="selectedMethod"
          :is-allow-va="isAllowVa"
          @selectMethod="onSelectPaymentMethod"
        />
        <div class="space-y-3 mt-3 lg:space-y-5 lg:mt-5">
          <PaymentImportantNote
            v-for="(provider, id) in importantNotesList"
            :key="id"
            :provider="provider"
            @click="onClickPriceScheme"
          />
        </div>
        <!-- Hide -->
        <RekafinOverview
          v-if="isOrderExtended && false"
          :disabledOrderBtn="rekafinAdditionalOrder.length > 0"
          class="hidden lg:block"
          @addRekafinOrder="onClickAddRekafinOrder"
        />
      </section>

      <section
        class="w-full lg:sticky lg:top-[90px] xl:top-[100px] lg:max-w-[370px] xl:max-w-[416px] lg:bg-white lg:border lg:border-[#A0A3BD14] lg:p-4 lg:rounded-[10px] payment-detail-shadow"
      >
        <ThrOption
          ref="tipSection"
          :thr-list="thrListSelected"
          :selected-thr="selectedThr"
          :is-allow-thr="isAllowThr"
          :validate-selected-thr="validateSelectedThr"
          :show-border="showBorder"
          :is-show-nominal="isShowNominal"
          @onAllowThr="onAllowThr"
          @selectThr="onSelectThr"
        />
        <!-- Hide -->
        <RekafinOverview
          v-if="isOrderExtended && false"
          :disabledOrderBtn="rekafinAdditionalOrder?.length > 0"
          class="lg:hidden"
          @addRekafinOrder="onClickAddRekafinOrder"
        />
        <div class="mt-[24px] md:mt-[24px] lg:mt-0">
          <div v-if="!isAfterJune2">
            <div
              v-if="orderData[0] && orderData[0].provider.slug == 'sekurban'"
            >
              <InstallmentPayments
                @onCheckInstallment="handleCheckisInstallmentPayments"
              />
            </div>
          </div>

          <hr class="my-6 hidden lg:block" />

          <PaymentSummaryCard
            ref="paymentBar"
            @submitPayment="createInvoice"
            :totalPrice="totalPrice"
            :serviceFee="serviceFee"
            :selectedThr="selectedThr"
            :hasNotifCharge="hasNotifCharge"
            :reminderFee="reminderFee"
            :isLoadingPayment="isLoadingPayment"
            :isWebview="isWebview"
            :totalPayment="totalPayment"
            :isLoadingPaymentButton="isLoadingPaymentButton"
            :isNetflixValid="isNetflixValid"
            :netflixOneMonthWarning="netflixOneMonthWarning"
            :isOrderExtended="isOrderExtended"
            :rekafinAdditionalOrder="rekafinAdditionalOrder"
            @clickNotifChargeInfo="
              isShowModalNotifChargeInfo = !isShowModalNotifChargeInfo
            "
          />
        </div>
      </section>
    </div>

    <ModalDuration
      :orderData="pickedOrder"
      :durationData="dataVariants"
      :showModal="isShowModalDuration"
      @onClose="toggleModalDuration"
      @pickDuration="pickDuration"
      :isLoading="isLoadingVariant"
      :isNetflixValid="isNetflixValid"
    />
    <ModalPayment
      :onClickOtomatis="createInvoice"
      :onClickManual="manualPayment"
      :showModal="isShowModalPayment"
      @onClose="OpenCloseModalPayment"
    />
    <ModalPriceScheme
      :show-modal="showModalScheme"
      :data-scheme="dataDetailProvider"
      @closeModal="closeModalScheme"
      @toSchemePage="toSchemePage"
    />
    <ModalNotifCharge
      :show="isShowModalNotifChargeInfo"
      @close="isShowModalNotifChargeInfo = false"
    />
    <RekafinPDPModal
      :customerInfo="detailOrder"
      :rekafinModalConfig="rekafinModalConfig"
      @onClose="rekafinModalConfig.isShow = !rekafinModalConfig.isShow"
      @refresh="getRekafinOrder"
    />
    <FlashSalePaymentCountdown
      v-if="!isLoadingPayment && hasFlashSale"
      :data="orderData[0]"
    />
  </div>
</template>

<script>
import ButtonDrop from '~/components/atoms/ButtonDropDownNew';
import Button from '~/components/atoms/Button';
import DropDownPricesListSubcribe from './views/DropDownPricesListSubcribe.vue';
import CustomerDetail from './views/OrderDetail.vue';
import PaymentDetail from './views/PaymentDetail.vue';
import PaymentMethod from './views/PaymentMethod.vue';
import ThrOption from './views/ThrOption.vue';
import OrderList from './views/OrderList.vue';
import ModalDuration from './views/ModalDuration.vue';
import ModalPayment from './views/ModalPayment.vue';
import OrderService from '~/services/OrderServices.js';
import MasterService from '~/services/MasterServices.js';
import PaymentService from '~/services/PaymentServices.js';
import { providerList } from '../../constants/price-scheme';
import ModalPriceScheme from '~/components/mollecules/ModalPriceScheme';
import { currencyFormat } from '~/helpers/word-transformation';
import CheckboxVue from '../../components/atoms/Checkbox.vue';
import moment from 'moment';
import BannerInformationNetflix from '../../components/mollecules/BannerInformationNetflix.vue';
import { getWebviewStatus } from '../../helpers/utils';
import PaymentImportantNote from './views/PaymentImportantNote.vue';
import { importantNote } from '../../constants/payment-important-notes';
import { paymentMethods } from '~/constants';
import NotifChargeBanner from './views/NotifChargeBanner.vue';
import UserService from '../../services/UserServices';
import ModalNotifCharge from './views/ModalNotifCharge.vue';
import Info from '~/components/icons/Info.vue';
import BannerConfirmation from './views/BannerConfirmation.vue';
import InstallmentPayments from './views/InstallmentPayments.vue';
import PaymentSummaryCard from './views/PaymentSummaryCard.vue';
import RekafinOverview from './views/Rekafin/RekafinOverview/index.vue';
import RekafinPDPModal from './views/Rekafin/RekafinPDPModal/index.vue';
import OrderCardRekafin from './views/Rekafin/OrderCardRekafin.vue';
import FlashSalePaymentCountdown from '~/components/mollecules/FlashSalePaymentCountdown.vue';
import { requireLogin } from '~/helpers/utils';

export default {
  name: 'NewPayment',
  layout: 'new',
  components: {
    ButtonDrop,
    DropDownPricesListSubcribe,
    Button,
    CustomerDetail,
    PaymentDetail,
    PaymentMethod,
    OrderList,
    ModalDuration,
    ModalPayment,
    ModalPriceScheme,
    CheckboxVue,
    BannerInformationNetflix,
    ThrOption,
    PaymentImportantNote,
    NotifChargeBanner,
    ModalNotifCharge,
    Info,
    BannerConfirmation,
    InstallmentPayments,
    PaymentSummaryCard,
    RekafinOverview,
    RekafinPDPModal,
    OrderCardRekafin,
    FlashSalePaymentCountdown,
  },
  data() {
    return {
      providerList,
      OrderService,
      MasterService,
      PaymentService,
      importantNote,
      UserService,
      currentDate: moment(),
      isInstallmentPayments: false,
      subcriptionPeriod: {
        name: '1 Bulan (Rp53.000)',
      },
      isShowModalDuration: false,
      isShowModalPayment: false,
      dataVariants: [],
      durationData: [true, false, false],
      orderUid: '',
      customerUid: '',
      type: 0,
      provider: '',
      isLoadingPayment: true,
      isLoadingVariant: false,
      isLoadingPaymentButton: false,
      orderData: [],
      totalPrice: 0,
      isWebview: false,
      detailOrder: {
        name: '',
        phone: '',
        email: '',
      },
      pickedOrder: {
        variantUid: '',
        packageName: '',
        orderNumber: '',
        orderUid: '',
        customerUid: '',
        duration: null,
        isHost: null,
        isPo: null,
        status: null,
      },
      dataVariants: [],
      showModalScheme: false,
      dataDetailProvider: {
        list: {},
        slug: '',
        name: '',
      },
      paymentMethod: ['QRIS'],
      selectedMethod: {
        code: 'QRIS',
        slug: 'qris',
      },
      selectedThr: 0,
      thrList: {
        twoMonth: [5000, 10000, 25000, 50000, 75000, 100000],
        threeMonth: [5000, 10000, 25000, 50000, 75000, 100000],
        sixMonth: [5000, 10000, 25000, 50000, 75000, 100000],
        twelveMonth: [5000, 10000, 25000, 50000, 75000, 100000],
      },
      thrListSelected: [],
      isAllowVa: false,
      isAllowThr: true,
      validateSelectedThr: true,
      isIncludeTip: 1,
      tipType: 'tip',
      isNetflixReguler: false,
      isNetflixValid: true,
      isThrValid: false,
      isNewUser: false,
      showBorder: false,
      isShowNominal: true,
      netflixOneMonthWarning: 'Harap ubah durasi netflix',
      referrer: '',
      reminderFee: 0,
      isShowModalNotifChargeInfo: false,
      paymentBarHeight: 0,
      isOrderExtended: false,
      rekafinUid: null,
      rekafinModalConfig: {
        isShow: false,
        isLoading: false,
        data: {},
      },
      rekafinAdditionalOrder: [],
    };
  },
  computed: {
    importantNotesList() {
      const providerSlugs = [];
      this.orderData.forEach((order) => {
        providerSlugs.push(order.provider.slug);
        const slugAndPackageName =
          order.provider.slug + order?.provider?.package?.name;
        providerSlugs.push(slugAndPackageName);
      });
      return this.importantNote.filter((provider) => {
        return providerSlugs.includes(
          provider.slug || provider.providerSlug + provider.packageName
        );
      });
    },
    isAfterJune2() {
      const june2th = moment('2025-06-02');
      return this.currentDate.isAfter(june2th);
    },
    totalPayment() {
      if (this.hasFlashSale) {
        return this.flashSaleData.price;
      }
      return this.isInstallmentPayments ? this.totalPrice / 2 : this.totalPrice;
    },
    isRekafin() {
      return (
        this.orderData?.some(
          (item) => item.provider.slug === 'rekafin' && item.checked
        ) || false
      );
    },
    paymentMethods() {
      const paymentList = paymentMethods;
      if (this.isRekafin) {
        const payment = paymentList.map((item) =>
          item.slug === 'qris' ? item : { ...item, isVa: true }
        );
        return payment;
      }
      return paymentList;
    },
    reminderChannel() {
      if (this.orderData) {
        const channel = this.orderData[0]?.reminderChannel || '';
        return channel;
      }
      return '';
    },
    hasNotifCharge() {
      if (this.reminderChannel === 'WA') {
        const orderList = this.orderData;
        if (orderList && orderList.length > 0) {
          const hasNotifFee = orderList.some(
            (item) => item.payment.paymentCycle > 1
          );
          this.reminderFee = hasNotifFee ? 400 : 0;
          return hasNotifFee;
        }
      }
      return false;
    },
    hasFlashSale() {
      const fs = this?.orderData[0]?.flashSale;
      if (!fs) return false;
      if (Object.keys(fs).length === 0) return false;
      return true;
    },
    flashSaleData() {
      return this?.orderData[0]?.flashSale ?? {};
    },
    serviceFee() {
      return this.totalPayment + this.reminderFee <= 65000 ? 500 : 1000;
    },
  },
  beforeDestroy() {
    window.removeEventListener('pageshow', this.handleLoadingPaymentButton);
    localStorage.removeItem('rekafin_uid');

    this.observer?.disconnect();
  },
  beforeMount() {
    this.isWebview = getWebviewStatus();
  },
  mounted() {
    this.initObserver();
    window.addEventListener('pageshow', this.handleLoadingPaymentButton);

    this.OrderService = new OrderService(this);
    this.MasterService = new MasterService(this);
    this.PaymentService = new PaymentService(this);
    this.UserService = new UserService(this);
    const {
      provider,
      type,
      order_uid,
      customer_uid,
      source,
    } = this.$router.history.current.query;
    this.provider = provider;
    this.type = parseInt(type);
    this.orderUid = order_uid;
    this.customerUid = customer_uid;
    this.referrer = source;
    this.rekafinUid = this.setRekafinUid();

    this.getPaymentDigital(order_uid, customer_uid, this.rekafinUid);
  },
  methods: {
    requireLogin,
    setThrListSelected(duration) {
      if (duration <= 2) {
        this.thrListSelected = this.thrList.twoMonth;
      } else if (duration <= 3) {
        this.thrListSelected = this.thrList.threeMonth;
      } else if (duration <= 6) {
        this.thrListSelected = this.thrList.sixMonth;
      } else {
        this.thrListSelected = this.thrList.twelveMonth;
      }
      // this.selectedThr = this.thrListSelected[0];
    },
    handleLoadingPaymentButton() {
      this.isLoadingPaymentButton = false;
    },
    onSelectPaymentMethod(method) {
      this.selectedMethod = method;
      this.paymentMethod = [];
      this.paymentMethod.push(method.code);
    },
    onSelectThr(thr) {
      this.selectedThr = thr;
      this.isThrValid = true;
      if (this.isNewUser) {
        this.isAllowThr = true;
      }
    },
    onAllowThr(status) {
      this.isAllowThr = status;
      this.validateSelectedThr = true;
      if (!status) {
        this.selectedThr = 0;
        this.isThrValid = true;
        this.isIncludeTip = 0;
        this.tipType = '';
        this.isShowNominal = false;
      } else {
        this.isShowNominal = true;
        this.isThrValid = false;
        this.isIncludeTip = 1;
        this.tipType = 'tip';
      }
    },

    onClickPriceScheme(provider) {
      this.dataDetailProvider = {
        list: this.providerList,
        slug: provider.slug,
        name: provider.name,
      };
      this.showModalScheme = true;
    },
    closeModalScheme() {
      this.showModalScheme = false;
    },
    toSchemePage() {
      this.$router.push('/info/scheme-of-price');
    },
    async getPaymentDigital(orderUid, customerUid, rekafinUid) {
      this.isLoadingPayment = true;
      const { OrderService } = this;

      try {
        if (this.isWebview) {
          await this.updateReminderChannel(customerUid).catch((err) =>
            console.log(err)
          );
        }

        const fetchPayment = await OrderService.getCheckoutData(
          orderUid,
          customerUid,
          rekafinUid
        );
        if (fetchPayment.data) {
          const dataResult = fetchPayment.data.data;
          const { moreOrder, ...rest } = dataResult;

          this.isOrderExtended = dataResult?.orderStatus === 4 || false;

          this.rekafinAdditionalOrder =
            dataResult?.moreOrder?.filter(
              (item) => item?.provider?.slug === 'rekafin'
            ) ?? [];

          this.detailOrder = {
            name: dataResult.customerName,
            phone: '+' + dataResult.customerPhone,
            email: dataResult.customerEmail,
          };
          let newOrder = [
            {
              ...rest,
              disable: true,
              checked: true,
            },
          ];
          if (moreOrder && moreOrder?.length > 0) {
            const moreData = moreOrder.map(({ ...res }) => ({
              ...res,
              disable: false,
              checked: false,
            }));
            let orders = [...newOrder, ...moreData];
            if (this.orderData?.length > 0) {
              const order = orders.map(({ ...res }, index) => ({
                ...res,
                disable: this.orderData[index].disable,
                checked: this.orderData[index].checked,
              }));
              this.orderData = order;

              let total = 0;
              for (let i = 0; i < order.length; i++) {
                if (order[i].checked) {
                  total += order[i].provider.package.variant.grandTotal;
                }
              }
              this.totalPrice = total;
            } else {
              this.orderData = orders;

              let total = 0;
              for (let i = 0; i < orders.length; i++) {
                if (orders[i].checked) {
                  total += orders[i].provider.package.variant.grandTotal;
                }
              }
              this.totalPrice = total;
            }
          } else {
            this.orderData = newOrder;

            if (rest.orderStatus == 1) {
              this.isNewUser = true;
              this.isAllowThr = false;
              this.isShowNominal = true;
            } else {
              this.isNewUser = false;
              this.isAllowThr = true;
              this.isShowNominal = true;
            }
            this.totalPrice = rest.provider.package.variant.grandTotal;
          }
          this.setThrListSelected(rest.provider.package.variant.duration);
          this.checkNetflixReguler();
          this.validateNetflixOrder();

          this.checkAllowVa();
        } else {
          throw new Error(fetchPayment);
        }
      } catch (error) {
        if (error.response?.status == 404) {
          this.$alert.show({
            status: 'error',
            message:
              'Order Anda Tidak Ditemukan / Sudah Terbayarkan dan sedang diproses',
          });
          setTimeout(
            function () {
              this.$router.push('/');
            }.bind(this),
            3000
          );
        } else if (error.response?.status == 403) {
          this.$alert.show({
            status: 'error',
            message:
              'Order ini adalah Paket User Host. Tidak dapat melanjutkan proses pembayaran',
          });
          setTimeout(
            function () {
              this.$router.push('/');
            }.bind(this),
            4000
          );
        }
        console.log(error);
      }
      this.isLoadingPayment = false;
    },
    async onCheckedOrder(order, index) {
      const { orderData } = this;
      const copyArray = [...orderData];
      copyArray[index] = { ...copyArray[index], checked: !order.checked };
      let total = 0;
      for (let i = 0; i < copyArray.length; i++) {
        if (copyArray[i].checked) {
          total += copyArray[i].provider.package.variant.grandTotal;
        }
      }
      this.validateNetflixOrder();
      this.totalPrice = total;
      this.orderData = copyArray;
      this.checkAllowVa();
    },
    checkAllowVa() {
      if (this.isRekafin) {
        return false;
      }
      this.isAllowVa = this.orderData.some((el) => {
        return el.checked && el.provider.package.variant.duration >= 6;
      });
    },
    async pickDuration(item) {
      this.toggleModalDuration();
      this.isLoadingPayment = true;
      const { OrderService } = this;
      const payload = {
        orderUid: this.pickedOrder.orderUid,
        customerUid: this.pickedOrder.customerUid,
        packageVariantUid: item.uid,
      };
      try {
        const fetchChangeVariant = await OrderService.changePackageVariant(
          payload
        );
        if (fetchChangeVariant.data) {
          this.selectedMethod = {
            code: 'QRIS',
            slug: 'qris',
          };
          this.paymentMethod = ['QRIS'];
          await this.getPaymentDigital(
            this.orderUid,
            this.customerUid,
            this.rekafinUid
          );
        }
      } catch (err) {
        console.log(JSON.stringify(err, null, 2));
      }
    },
    checkNetflixReguler() {
      const netflixOrders = this.orderData.filter(
        (item) => item.provider.slug === 'netflix'
      );
      const regulerNetflixOrders = netflixOrders.filter(
        (item) => !item.provider.package.isHost
      );
      if (regulerNetflixOrders.length > 0) {
        this.isNetflixReguler = true;
      }
    },
    validateNetflixOrder() {
      const selectedOrders = this.orderData.filter((item) => item.checked);
      const netflixOrders = selectedOrders.filter(
        (item) => item.provider.slug === 'netflix'
      );
      const regulerNetflixOrders = netflixOrders.filter(
        (item) => !item.provider.package.isHost
      );
      const hasOneMonth = regulerNetflixOrders.some(
        (item) => item.provider.package.variant.duration === 1
      );
      this.isNetflixValid = !hasOneMonth;
    },
    showTemporaryBorder() {
      this.showBorder = true;
      setTimeout(() => {
        this.showBorder = false;
      }, 3000);
    },

    async createInvoice() {
      if (
        (!this.isNewUser && this.isAllowThr && this.selectedThr == 0) ||
        (this.isAllowThr && this.selectedThr == 0)
      ) {
        this.validateSelectedThr = false;
        this.showTemporaryBorder();
        this.scrollToTipSection();
        return;
      }
      this.isLoadingPaymentButton = true;
      if (this.isInstallmentPayments) {
        const notesPayload = {
          orderUid: this.orderData[0].orderUid,
          customerUid: this.customerUid,
          notes: 'Cicilan 2x',
        };
        const isNotesUpdated = await this.updateOrderNotes(notesPayload);
        if (!isNotesUpdated) {
          this.$alert.show({
            status: 'error',
            message: 'Terjadi kesalahan. Harap coba kembali',
          });
          this.isLoadingPaymentButton = false;
          return;
        }
      }
      const { PaymentService } = this;
      let orders = this.orderData
        .filter((item) => item.checked)
        .map((item) => ({
          orderUid: item.orderUid,
          packageVariantUid: item.provider.package.variant.uid,
        }));
      const source = this.isWebview ? 'app' : this.referrer || 'web';

      let rekafinAdditionalTotal = 0;

      if (this.rekafinAdditionalOrder.length > 0) {
        const rekafinAdditionalOrders = this.rekafinAdditionalOrder.map(
          (item) => ({
            orderUid: item.orderUid,
            packageVariantUid: item.provider.package.variant.uid,
          })
        );

        rekafinAdditionalTotal = this.rekafinAdditionalOrder.reduce(
          (sum, item) => sum + Number(item?.payment?.totalPrice || 0),
          0
        );

        orders = [...orders, ...rekafinAdditionalOrders];
      }

      const payload = {
        customerUid: this.customerUid,
        totalAmount:
          this.totalPayment +
          this.serviceFee +
          this.selectedThr +
          this.reminderFee +
          rekafinAdditionalTotal,
        paymentMethod: this.paymentMethod,
        serviceFee: this.serviceFee,
        isIncludeTip: this.isIncludeTip,
        tipType: this.tipType,
        tipAmount: this.selectedThr,
        order: orders,
        source: source,
        reminderFee: this.reminderFee,
        reminderChannel: this.reminderChannel,
        isFlashSale: this.hasFlashSale ? 1 : 0,
      };

      let counter = 0;
      do {
        try {
          let fetchCreateInvoice;
          if (this.isRekafin) {
            const rekafinPayload = {
              ...payload,
              order: payload.order[0],
            };
            fetchCreateInvoice = await PaymentService.createInvoiceRekafin(
              rekafinPayload
            );
          } else {
            fetchCreateInvoice = await PaymentService.createInvoice(payload);
          }
          if (fetchCreateInvoice.data) {
            const dataResult = fetchCreateInvoice.data.data;
            if (dataResult) {
              counter = 5;
              localStorage.removeItem('rekafin_uid');
              window.location.href = dataResult.invoice_url;
            } else {
              counter++;
            }
          } else {
            throw new Error(fetchCreateInvoice);
          }
        } catch (error) {
          counter++;
          this.isLoadingPaymentButton = false;
          console.log(JSON.stringify(error, null, 2));
        }
      } while (counter < 3);
      if (counter === 3) {
        this.isLoadingPaymentButton = false;
        this.$alert.show({
          status: 'error',
          message: 'Terjadi kesalahan. Harap coba kembali',
        });
      }
    },

    async updateOrderNotes(payload) {
      try {
        const fetchUpdateNotes = await this.OrderService.updateOrderNotes(
          payload
        );
        if (fetchUpdateNotes.data) {
          return true;
        } else {
          return false;
        }
      } catch (error) {
        console.log(error);
        return false;
      }
    },
    manualPayment() {
      const orders = this.orderData
        .filter((item) => item.checked)
        .map((item) => item.orderUid);
      this.$router.push({
        path: `/payment-manual`,
        query: {
          type: this.type,
          order_uid: orders.join(),
          customer_uid: this.customerUid,
        },
      });
    },
    async getDetailVariant(data) {
      this.toggleModalDuration();
      this.isLoadingVariant = true;
      const { slug } = data.provider;
      const { uid, variant } = data.provider.package;
      this.pickedOrder = {
        variantUid: variant.uid,
        packageName: slug,
        orderNumber: data.orderNumber,
        orderUid: data.orderUid,
        customerUid: data.customerUid,
        duration: data.provider.package.variant.duration,
        isHost: data.provider.package.isHost,
        isPo: data.provider.package.isPO,
        status: data.orderStatus,
      };
      const { MasterService } = this;
      try {
        const fetchDetailVariant = await MasterService.getVariantByPackageUid(
          uid
        );
        if (fetchDetailVariant.data) {
          const { data } = fetchDetailVariant.data;
          let variants = [];
          data.forEach((variant) => {
            if (variant.providerName === 'Netflix') {
              if (this.pickedOrder.isHost && variant.duration === 1) {
                variants.push(variant);
              } else if (!this.pickedOrder.isHost && variant.duration !== 1) {
                variants.push(variant);
              }
            } else {
              variants.push(variant);
            }
          });
          this.dataVariants = variants;
        } else {
          throw new Error(fetchDetailVariant);
        }
      } catch (error) {
        console.log(JSON.stringify(error, null, 2));
      }
      this.isLoadingVariant = false;
    },
    async updateReminderChannel(customerUid) {
      try {
        const payload = {
          customerUid,
          reminderChannel: 'APP',
        };
        await this.UserService.updateReminderChannel(payload);
      } catch (error) {
        console.log(error);
      }
    },
    toggleModalDuration() {
      this.isShowModalDuration = !this.isShowModalDuration;
    },
    OpenCloseModalPayment() {
      this.isShowModalPayment = !this.isShowModalPayment;
    },
    handleCheckisInstallmentPayments(val) {
      this.isInstallmentPayments = val;
    },
    initObserver() {
      const el = this.$refs.paymentBar.$el;

      this.observer = new ResizeObserver((entries) => {
        this.updateHeight(entries[0].target);
      });

      this.observer.observe(el);
      this.updateHeight(el);
    },

    updateHeight(el) {
      const isMobile = window.innerWidth < 1024;
      this.paymentBarHeight = isMobile ? el.offsetHeight : 48;
    },
    getRekafinOrder(rekafinOrderUid) {
      this.rekafinModalConfig.isShow = false;
      const { order_uid, customer_uid } = this.$route.query;

      this.getPaymentDigital(order_uid, customer_uid, rekafinOrderUid);
    },
    onClickAddRekafinOrder() {
      const isLogedIn = this.requireLogin(this);
      if (!isLogedIn) {
        this.$alert.show({
          status: 'error',
          title: 'Kamu belum login',
          message: 'Harap login untuk memesan',
          duration: 4000,
        });

        return;
      } else {
        this.rekafinModalConfig.isShow = !this.rekafinModalConfig.isShow;
        this.getRekafinProvider();
      }
    },
    async getRekafinProvider() {
      try {
        this.rekafinModalConfig.isLoading = true;

        if (Object.keys(this.rekafinModalConfig.data).length === 0) {
          const res = await this.MasterService.getProviderDetail({
            slug: 'rekafin',
          });

          const data = res?.data?.data;
          if (data) {
            this.rekafinModalConfig.data = data;
          }
        }
      } catch (error) {
        console.error(error);
      } finally {
        this.rekafinModalConfig.isLoading = false;
      }
    },
    scrollToTipSection() {
      const tipSection = this.$refs.tipSection.$el;
      const navbarHeight = 100;
      if (tipSection) {
        const topPos =
          tipSection.getBoundingClientRect().top +
          window.pageYOffset -
          navbarHeight;
        window.scrollTo({ top: topPos, behavior: 'smooth' });
      }
    },
    setRekafinUid() {
      const queryUid = this.$route.query.rekafin_uid;

      if (queryUid) {
        return queryUid;
      }

      if (process.client) {
        const storedUid = localStorage.getItem('rekafin_uid');

        if (storedUid) {
          return storedUid;
        }
      }
      return null;
    },
    deleteRekafinOrder(order) {
      this.rekafinAdditionalOrder = this.rekafinAdditionalOrder.filter(
        (item) => item.orderNumber !== order.orderNumber
      );
      const query = { ...this.$route.query };

      delete query.rekafin_uid;

      this.$router.replace({ query });
      localStorage.removeItem('rekafin_uid');
    },
    currencyFormat,
  },
};
</script>
<style scoped>
@media (min-width: 1024px) {
  .payment-detail-shadow {
    box-shadow: 0px 4px 4px 0px #0000001f;
  }
}
</style>
