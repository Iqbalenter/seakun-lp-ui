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
      <div class="flex items-center gap-2 text-sm">
        <Breadcrumb
          :text="order?.product?.name"
          :sub="['Checkout']"
          link-home="/merchandise"
          classText="line-clamp-1	text-[12px] leading-[14px] md:text-[14px] md:leading-[16px]"
        />
      </div>
      <div class="block lg:flex gap-5 mt-4">
        <div class="lg:w-[752px] gap-5">
          <div class="font-bold text-[18px] md:text-[24px] leading-[39px]">
            Checkout
          </div>

          <div class="flex bg-[#E9FCF8] gap-2 rounded-lg px-4 py-2 mt-4">
            <img
              src="/images/merchandise/checkout.webp"
              alt="checkout"
              class="w-[50px] h-[34px] md:w-[72px] md:h-[50px] object-contain"
            />
            <div
              class="flex items-center text-[#417465] text-xs md:text-[14px] leading-[16px] font-medium"
            >
              Ini halaman terakhir dari proses orderanmu. Pastikan semua sudah
              benar, ya. :)
            </div>
          </div>
          <div
            class="rounded-lg bg-[#F4FDFA80] border border-[#8DCABE1A] px-6 py-[10px] mt-4 relative"
            :class="
              isDestination
                ? ` !min-h-[66px] !py-2  md:!py-[19px]  !pl-3 !pr-[14px]  `
                : ` !min-h-[126px]`
            "
          >
            <div
              class="absolute top-0 left-0 h-full w-[5px] rounded-l-[4px]"
              :class="isDestination ? `bg-[#F49797]` : `bg-[#08A081]`"
            ></div>
            <div v-if="isDestination">
              <div class="hidden md:flex justify-between items-center">
                <div class="flex items-center gap-2">
                  <div class="w-7 h-7">
                    <img src="/images/merchandise/maps.webp" alt="" />
                  </div>
                  <div
                    class="flex text-[##2D2D2D] text-[14px] leading-[16px] md:text-[16px] md:leading-[19px] font-semibold text-left md:text-center items-center justify-center"
                  >
                    Alamat pengiriman belum lengkap nih, yuk segera tambahkan!
                  </div>
                </div>
                <div
                  class="border border-[#08A081] text-[#08A081] font-semibold text-xs py-[7px] px-[8px] rounded cursor-pointer leading-[19px] w-[98px] h-[28px] whitespace-nowrap flex items-center text-[12px]"
                  @click="openForm('add')"
                >
                  Tambah Alamat
                </div>
              </div>
              <div class="md:hidden flex gap-2">
                <div class="w-6 h-6">
                  <img src="/images/merchandise/maps.webp" alt="" />
                </div>
                <div class="">
                  <div
                    class="text-[#2D2D2D] text-[11px] leading-[18px] md:text-[16px] md:leading-[19px] font-medium text-left md:text-center"
                  >
                    Alamat pengiriman belum lengkap nih, yuk segera tambahkan!
                  </div>
                  <div
                    class="text-[#08A081] font-semibold text-xs cursor-pointer leading-[18px] whitespace-nowrap flex items-center text-[11px] underline mt-1"
                    @click="openForm('add')"
                  >
                    Tambah Alamat
                  </div>
                </div>
              </div>
            </div>
            <div v-else>
              <div class="flex justify-between h-7">
                <div class="font-medium text-[16px] leading-[26px]">
                  Alamat pengiriman
                </div>
                <div
                  class="border border-[#08A081] text-[#08A081] font-semibold text-xs py-[7px] px-[6.5px] rounded cursor-pointer leading-[19px] w-[82px] whitespace-nowrap flex items-center"
                  @click="openForm('edit')"
                >
                  Ubah Alamat
                </div>
              </div>
              <div class="border border-[#8DCABE33] mt-3 mb-4"></div>
              <div class="mt-2" v-if="!isLoadingGetData">
                <div class="flex gap-3">
                  <div
                    class="text-[12px] md:text-[14px] leading-[16px] font-normal"
                  >
                    {{ order.receipientName }} ({{ order.receipientPhone }})
                  </div>
                </div>
                <div
                  class="mt-2 md:mt-3 text-[12px] md:text-[14px] leading-[16px] font-normal"
                >
                  {{ order.address }}, {{ order.district }}, {{ order.city }},
                  {{ order.province }}
                </div>
              </div>
            </div>

            <div v-else>
              <div class="flex gap-3 animate-pulse">
                <div
                  class="flex items-center justify-center border border-gray-300 rounded-[6px] h-5 px-2 py-1 gap-1 bg-gray-200 text-gray-400 text-[12px] font-medium"
                >
                  <div class="h-3 w-3 bg-gray-300 rounded-full"></div>
                  <div class="h-3 w-16 bg-gray-300 rounded"></div>
                </div>

                <div
                  class="h-3 bg-gray-200 rounded w-[150px] md:w-[180px]"
                ></div>
              </div>

              <div
                class="mt-2 md:mt-3 h-3 bg-gray-200 rounded w-[200px] md:w-[250px]"
              ></div>
            </div>
          </div>

          <div class="mt-4">
            <div class="font-medium text-[16px] leading-[26px]">
              Barang yang dibeli
            </div>

            <div class="flex justify-between mt-2" v-if="!isLoadingGetData">
              <div class="flex gap-3">
                <div
                  class="bg-white w-[90px] h-[90px] flex items-center justify-center border border-[#DCE1E0] rounded-lg"
                >
                  <img
                    :src="`${order?.product?.productVariant.iconUrl}`"
                    alt=""
                    class="w-[80px] h-[60px] object-contain"
                  />
                </div>
                <div>
                  <div
                    class="text-[12px] leading-[19px] md:text-[14px] md:leading-[23px] font-medium font-[#000000]"
                  >
                    {{ order.product.name }}
                  </div>
                  <div
                    class="text-[#66738F] text-[11px] leading-[18px] md:text-xs md:leading-[19px] font-normal mt-1"
                  >
                    Preorder
                  </div>
                  <div class="flex gap-2 mt-2">
                    <div
                      class="rounded-[20px] border border-[#08A08180] py-[0.5px] px-2 text-[12px] leading-[19px] md:text-[14px] md:leading-[23px] text-[#000000] bg-[#E1F7F2] font-medium"
                    >
                      {{ order.product.productVariant.name }}
                    </div>
                    <div
                      class="rounded-[20px] border border-[#08A08180] py-[0.5px] px-2 text-[12px] leading-[19px] md:text-[14px] md:leading-[23px] text-[#000000] bg-[#E1F7F2] font-medium"
                    >
                      {{ order.product.productVariant.variantSize.size }}
                    </div>
                  </div>
                  <div
                    class="mt-3 text-[#08A081] font-bold text-[16px] leading-26px"
                  >
                    {{ currencyFormat(price) }}
                  </div>
                </div>
              </div>
              <div class="flex gap-2 items-end">
                <div
                  class="w-8 h-8 border border-[#DCE1E0] p-[6px] cursor-pointer"
                  @click="changeQty('min')"
                >
                  <img src="/images/merchandise/line-md_minus.svg" alt="" />
                </div>
                <div
                  class="h-8 font-semibold text-[14px] leading-[22px] md:text-[16px] md:leading-[22px] flex items-center justify-center"
                >
                  {{ formOrder.quantity }}
                </div>
                <div
                  class="w-8 h-8 border border-[#DCE1E0] p-[6px] cursor-pointer"
                  @click="changeQty('plus')"
                >
                  <img src="/images/merchandise/line-md_plus.svg" alt="" />
                </div>
              </div>
            </div>
            <div v-else class="flex justify-between mt-2">
              <div class="flex gap-3 animate-pulse">
                <div
                  class="bg-gray-200 w-[90px] h-[90px] items-center content-center rounded-md"
                ></div>
                <div>
                  <div class="h-4 bg-gray-200 rounded w-[120px] mb-2"></div>

                  <div class="h-3 bg-gray-200 rounded w-[60px] mb-4"></div>

                  <div class="flex gap-2 mt-2">
                    <div class="h-4 bg-gray-200 rounded-[20px] w-[80px]"></div>
                    <div class="h-4 bg-gray-200 rounded-[20px] w-[80px]"></div>
                  </div>

                  <div class="h-5 bg-gray-200 rounded w-[100px] mt-3"></div>
                </div>
              </div>

              <div class="flex gap-2 items-end animate-pulse">
                <div
                  class="w-8 h-8 border border-[#DCE1E0] p-[6px] cursor-pointer bg-gray-200 rounded-full"
                ></div>

                <div class="h-5 bg-gray-200 rounded w-[30px]"></div>
                <div
                  class="w-8 h-8 border border-[#DCE1E0] p-[6px] cursor-pointer bg-gray-200 rounded-full"
                ></div>
              </div>
            </div>
          </div>
       
          <div v-if="!isDestination">
            <div class="mt-4">
              <div
                class="text-[14px] leading-[23px] md:text-[16px] md:leading-[26px] font-medium"
              >
                Pilih Ekspedisi
              </div>
              <div class="relative mt-3">
                <select
                  class="appearance-none rounded-lg border px-4 py-[7.5px] gap-8 w-full h-[46px] text-[14px] md:text-[16px] leading-[16px] md:leading-[19px] bg-white"
                  @change="fetchCost"
                  v-model="courierSelected"
                >
                  <option value="" selected>Pilih Ekspedisi</option>
                  <option
                    v-for="courier in courierActive"
                    :value="courier.code"
                  >
                    {{ courier.label }}
                  </option>
                </select>
                <span
                  class="absolute top-1/2 right-[15px] -translate-y-1/2 pointer-events-none"
                >
                  <img
                    src="/images/merchandise/direction.svg"
                    alt=""
                    class="w-[22px] h-[22px]"
                  />
                </span>
              </div>
            </div>
            <div class="mt-4">
              <div
                class="text-[14px] leading-[23px] md:text-[16px] md:leading-[26px] font-medium"
              >
                Pilih Pengiriman
              </div>
              <div class="relative mt-3">
                <select
                  class="appearance-none rounded-lg border px-4 py-[7.5px] gap-8 w-full h-[46px] text-[14px] md:text-[16px] leading-[16px] md:leading-[19px] bg-white"
                  v-model="shipmentSelected"
                  @change="changeShipment"
                >
                  <option value="" selected>Pilih Pengiriman</option>
                  <option v-for="shipment in shipments" :value="shipment">
                    {{ shipment.courierService }} ({{
                      currencyFormat(shipment.courierCost)
                    }})
                  </option>
                </select>
                <span
                  class="absolute top-1/2 right-[15px] -translate-y-1/2 pointer-events-none"
                >
                  <img
                    src="/images/merchandise/direction.svg"
                    alt=""
                    class="w-[22px] h-[22px]"
                  />
                </span>
              </div>
              <div class="flex py-[2px] gap-2 mt-3">
                <img
                  src="/images/merchandise/outline_delivery.svg"
                  class="w-5 h-5"
                  alt=""
                />
                <div
                  class="text-[#66738F] text-[12px] leading-[19px] md:text-[14px] md:leading-[23px] font-normal"
                >
                  Estimasi pengiriman:
                  {{
                    shipmentSelected.courierEtd
                      ? ` ${shipmentSelected.courierEtd} hari`
                      : `-`
                  }}
                </div>
              </div>
            </div>
          </div>
          <div class="mt-6">
            <div
              class="text-[14px] font-medium leading-[23px] md:text-[16px] md:font-semibold md:leading-[26px]"
            >
              Metode Pembayaran
            </div>
            <PaymentMethod
              :method-list="paymentMethods"
              :selected-method="selectedMethod"
              :is-allow-va="isAllowVa"
              @selectMethod="onSelectPaymentMethod"
            />
          </div>
        </div>
        <div class="lg:w-[352px]">
          <div
            class="md:border-[0.5px] rounded-lg md:p-4 gap-3 border-[#66738F80] mt-6 lg:mt-0"
          >
            <div
              class="text-[14px] leading-[23px] font-medium md:text-[16px] md:leading-[22px] md:font-semibold"
            >
              Detail Pesanan
            </div>
            <div
              class="flex justify-between mt-2 md:mt-3 font-medium text-[14px] leading-[23px]"
            >
              <div class="">
                Total Harga ({{ this.formOrder.quantity }} barang)
              </div>
              <div class="">
                {{ currencyFormat(this.price * this.formOrder.quantity) }}
              </div>
            </div>
            <div
              class="flex justify-between mt-2 md:mt-3 font-medium text-[14px] leading-[22px]"
            >
              <div class="">Total Ongkos kirim</div>
              <div>{{ currencyFormat(formOrder.courierCost) }}</div>
            </div>
            <div
              class="flex justify-between mt-2 md:mt-3 font-medium text-[14px] leading-[22px]"
            >
              <div class="">Biaya Transfer</div>
              <div>{{ currencyFormat(adminFee) }}</div>
            </div>
          </div>
          <div
            class="mt-4 mb:mt-5 mb-6 flex font-semibold text-[14px] leading-[23px] md:text-[16px] md:leading-[26px] justify-between"
          >
            <div class="">Total Tagihan</div>
            <div class="text-[#08A081] !font-bold">
              {{ currencyFormat(totalPrice + adminFee) }}
            </div>
          </div>

          <Button
            add-class="w-full text-base text-white bg-primary py-3 text-center font-bold"
            content-class="flex justify-center items-center gap-1"
            :disabled="!isCompleted"
            :is-loading="isLoading"
            @click="submitCheckout()"
          >
            <span class="!m-0">Bayar Sekarang</span></Button
          >
        </div>
      </div>
      <ModalForm
        ref="formRef"
        :is-show="isShowModalForm"
        :is-loading="isLoading"
        @onClose="isShowModalForm = !isShowModalForm"
        :provinces="provinces"
        :cities="cities"
        :paramsDestination="paramsDestination"
        @fetch-cities="fetchCities"
        @set-cities="setCities"
        @submit-destination="submitDestination"
      />
    </div>
  </div>
</template>

<script>
import Breadcrumb from '~/components/atoms/Breadcrumb.vue';
import ModalForm from './views/modal-form.vue';
import NavbarProvider from '~/components/mollecules/NavbarProvider.vue';
import Button from '~/components/atoms/Button.vue';
import {
  currencyFormat,
  unixToIndonesianDate,
} from '~/helpers/word-transformation';
import PaymentMethod from './views/PaymentMethod.vue';
import MerchandiseServices from '~/services/MerchandiseServices';
export default {
  head() {
    return {
      meta: [
        {
          name: 'viewport',
          content:
            'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no',
        },
      ],
    };
  },
  name: 'Merchandise',
  components: {
    NavbarProvider,
    Breadcrumb,
    Button,
    ModalForm,
    PaymentMethod,
    MerchandiseServices,
  },
  data() {
    return {
      isLoadingGetData: true,
      paymentMethods: [
        {
          code: 'QRIS',
          slug: 'qris',
          isVa: false,
        },
        {
          code: 'OVO',
          slug: 'ovo',
          isVa: false,
        },
        {
          code: 'DANA',
          slug: 'dana',
          isVa: false,
        },
        {
          code: 'SHOPEEPAY',
          slug: 'shopeepay',
          isVa: false,
        },
        {
          code: 'LINKAJA',
          slug: 'linkaja',
          isVa: false,
        },
        // {
        //   code: 'ALFAMART',
        //   slug: 'alfamart',
        //   isVa: true,
        // },
        // {
        //   code: 'BNI',
        //   slug: 'bni',
        //   isVa: true,
        // },
        // {
        //   code: 'BRI',
        //   slug: 'bri',
        //   isVa: true,
        // },
        // {
        //   code: 'MANDIRI',
        //   slug: 'mandiri',
        //   isVa: true,
        // },
        // {
        //   code: 'PERMATA',
        //   slug: 'permata',
        //   isVa: true,
        // },
      ],
      formOrder: {
        orderUid: '',
        customerUid: '',
        quantity: 1,
        courierCompany: '',
        courierService: '',
        courierCost: 0,
        courierEtd: '',
        paymentMethod: '',
      },
      order: [],
      isAllowVa: true,
      isShowModalForm: false,
      isDestination: false,
      isLoading: false,
      price: 0,
      adminFee: 0,
      totalPrice: 0,
      isOpenMenu: false,
      selectedMethod: {
        code: 'QRIS',
        slug: 'qris',
      },
      shipments: [],
      shipmentSelected: '',
      courierSelected: '',
      paramsCosts: {
        origin: '278',
        destination: '',
        weight: 0,
        courier: '',
      },
      paramsDestination: {
        orderUid: '',
        customerUid: '',
        address: '',
        district: '',
        city: '',
        cityId: '',
        province: '',
        provinceId: '',
        deliveryNotes: '',
        receipientName: '',
        receipientPhone: '',
      },
      provinces: [],
      cities: [],
      courierActive: [
        { code: 'jne', label: 'JNE' },
        { code: 'tiki', label: 'TIKI' },
        { code: 'pos', label: 'POS' },
      ],
      isCompleted: false,
    };
  },
  mounted() {
    this.fetchMerchandise();
    this.isFormCompleted();
  },
  methods: {
    async fetchMerchandise() {
      try {
        const customerUid = this.$cookies.get('customerUid');
        const params = {
          orderUid: this.$route.params.uid,
          customerUid: customerUid,
        };
        this.MerchandiseServices = new MerchandiseServices(this);
        const datas = await this.MerchandiseServices.getOrder(params);
        if (datas && datas.data && datas.data.data) {
          if (datas.data.data.statusDetail.value == 'Paid') {
            this.$alert.show({
              status: 'error',
              message: 'Sudah Terbayarkan dan sedang diproses',
            });
            setTimeout(
              function () {
                this.$router.push('/');
              }.bind(this),
              3000
            );
          }
          this.order = datas.data.data;
          const tempForm = {
            orderUid: this.order.uid,
            customerUid: this.order.uid,
            quantity: this.order.items[0].quantity,
          };
          this.formOrder = {
            ...this.formOrder,
            ...tempForm,
          };
          this.paramsCosts = {
            ...this.paramsCosts,
            destination: this.order.cityId || '',
          };

          this.paramsDestination = {
            orderUid: this.order.uid,
            customerUid: this.order.uid,
            address: this.order.address || '',
            district: this.order.district || '',
            city: this.order.city || '',
            cityId: this.order.cityId || '',
            province: this.order.province || '',
            provinceId: this.order.provinceId || '',
            deliveryNotes: this.order.deliveryNotes || '',
            receipientName: this.order.receipientName || '',
            receipientPhone: this.order.receipientPhone || '',
          };
          if (!this.paramsCosts.destination) {
            this.isDestination = true;

            this.fetchProvince();
          } else {
            this.isDestination = false;
            // this.fetchCost();
          }
          this.price = this.order.items[0].price;
          this.calculateTotal();

          this.isLoadingGetData = false;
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

    async fetchProvince() {
      try {
        this.MerchandiseServices = new MerchandiseServices(this);
        const datas = await this.MerchandiseServices.getProvince();
        this.provinces = datas.data.data;
      } catch (error) {
        console.error('Gagal mengambil data wilayah:', error);
      }
    },
    async fetchCities(province) {
      try {
        if (province.province_id) {
          const params = {
            provinceId: province.province_id,
          };
          this.MerchandiseServices = new MerchandiseServices(this);
          const datas = await this.MerchandiseServices.getCities(params);
          this.cities = datas.data.data;
        }
      } catch (error) {
        console.error('Gagal mengambil data wilayah:', error);
      }
    },

    async onClickShare() {
      this.isShowModalShare = true;
    },
    openForm(action) {
      this.fetchProvince();
      this.isShowModalForm = true;
      if (action == 'edit') {
        const formRef = this.$refs.formRef;
        if (formRef) {
          formRef.setvalueEdit();
        } else {
          console.error('Form reference is not available');
        }
      }
    },
    changeShipment() {
      this.formOrder = {
        ...this.formOrder,
        ...{
          courierCompany: this.shipmentSelected.courierCompany,
          courierService: this.shipmentSelected.courierService,
          courierCost: this.shipmentSelected.courierCost,
          courierEtd: this.shipmentSelected.courierEtd,
          paymentMethod: this.selectedMethod.code,
        },
      };
      this.calculateTotal();
      this.isFormCompleted();
    },
    calculateWeight(qty) {
      const weight = 1000;
      const range = 5;
      const kelompok = Math.ceil(qty / range);
      return weight * kelompok;
    },
    async fetchCost() {
      try {
        if (this.paramsDestination.cityId == '') {
          this.$alert.show({
            status: 'error',
            message: 'Lengkapi Data Alamat',
          });
        } else {
          this.shipments = [];
          this.MerchandiseServices = new MerchandiseServices(this);
          const params = {
            origin: '278',
            destination: this.paramsDestination.cityId,
            weight: this.calculateWeight(this.formOrder.quantity),
            courier: this.courierSelected,
          };
          const datas = await this.MerchandiseServices.getCost(params);
          const dataCourier = datas.data.data[0];
          dataCourier.costs.map((cost) => {
            const keywords = ['trucking', 'motor'];
            const isMatch = keywords.some((word) =>
              cost.description.toLowerCase().includes(word.toLowerCase())
            );
            if (!isMatch) {
              const kalimat = cost.cost[0].etd;
              const kataDihapus = ['hari'];
              const estimasiDate = kalimat
                .split(' ')
                .filter((kata) => !kataDihapus.includes(kata.toLowerCase()))
                .join(' ')
                .split(/[\s\-]+/);
              // const estimasiDate = kalimat.split(/[\s\-]+/);
              let lengthDay = 0;
              if (estimasiDate.length == 1) {
                lengthDay = estimasiDate[0];
              } else {
                lengthDay = estimasiDate[1];
              }
              const jakartaDate = new Date();
              jakartaDate.setDate(
                jakartaDate.getDate() + (parseInt(lengthDay) + 1)
              );
              const jakartaUnixTimestamp = Math.floor(
                jakartaDate.getTime() / 1000
              );
              this.shipments = [
                ...this.shipments,
                {
                  courierCompany: dataCourier.code.toUpperCase(),
                  courierService: cost.description,
                  courierCost: cost.cost[0].value,
                  courierEtdLabel: unixToIndonesianDate(jakartaUnixTimestamp),
                  courierEtd: cost.cost[0].etd,
                },
              ];
            }
          });
        }
      } catch (error) {
        console.error('Gagal mengambil data cost:', error);
      }
    },
    onToggleNavbarMenu(isOpen) {
      this.isOpenMenu = isOpen;
    },
    changeImage(img) {
      this.selectedImage = img;
    },
    changeColor(color) {
      this.selectedcolor = color;
    },
    changeVariant(variant) {
      this.selectedVariant = variant;
    },
    changeSize(size) {
      this.selectedSize = size;
    },
    unixToIndonesianDate,
    changeQty(act) {
      const oldWeight = this.calculateWeight(this.formOrder.quantity);
      if (act == 'min') {
        if (this.formOrder.quantity != 1) {
          this.formOrder.quantity--;
        }
      } else {
        this.formOrder.quantity++;
      }
      const newWeight = this.calculateWeight(this.formOrder.quantity);
      // this.courierSelected = '';
      if (newWeight != oldWeight) {
        this.shipmentSelected = '';
        this.formOrder.courierCost = 0;
        this.fetchCost()
      }
      this.isFormCompleted();
      this.calculateTotal();
    },
    calculateTotal() {
      this.totalPrice =
        this.price * this.formOrder.quantity + this.formOrder.courierCost;
      if (this.totalPrice > 65000) {
        this.adminFee = 1000;
      } else {
        this.adminFee = 500;
      }
    },
    async submitCheckout() {
      try {
        this.isCompleted = false;
        this.isLoading = true;

        // this.$router.push('/merchandise/checkout/success');

        this.MerchandiseServices = new MerchandiseServices(this);
        const datas = await this.MerchandiseServices.createInvoice(
          this.formOrder
        );
        if (datas.data.data) {
          this.isCompleted = true;
        }
        this.isLoading = false;

        // console.log(datas)
        // console.log(datas.data.data.invoiceUrl)
        window.location.href = datas.data.data.invoiceUrl;
      } catch (error) {
        this.isLoading = false;

        this.$alert.show({
          status: 'error',
          message: 'Terjadi kesalahan. Harap coba kembali',
        });
      }
    },

    currencyFormat,
    onSelectPaymentMethod(method) {
      this.selectedMethod = method;
      this.formOrder.paymentMethod = method.code;
      this.paymentMethod = [];
      this.paymentMethod.push(method.code);
    },
    setCities(id) {},
    async submitDestination() {
      this.isLoading = true;

      // console.log( this.paramsDestination)

      this.MerchandiseServices = new MerchandiseServices(this);
      const datas = await this.MerchandiseServices.updateDestination(
        this.paramsDestination
      );
      this.$alert.show({
        status: 'success',
        message: `Berhasil Update Alamat`,
      });
      localStorage.setItem(
        'paramsDestination',
        JSON.stringify(this.paramsDestination)
      );
      this.isShowModalForm = false;
      this.isLoading = false;
      this.fetchMerchandise();

      // this.fetchCost();
    },
    isFormCompleted() {
      this.isCompleted = !Object.values(this.formOrder).some(
        (value) => value === '' || value === 0
      );
    },
  },
};
</script>

<style></style>