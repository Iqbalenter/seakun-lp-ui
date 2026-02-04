<template>
  <div>
    <KebabLoader v-if="isFecthingAdditionalPayment" />
    <div v-else>
      <section v-if="!customerData">
        <div class="bg-white mx-auto w-fit mt-[100px]">
          <img
            class="mx-auto w-[200px] lg:w-[300px]"
            src="/images/illustration/table-not-found.webp"
            alt="pesanan tidak ditemukan"
          />
          <p
            class="text-sm md:text-base lg:text-xl mt-[12px] lg:mt-[24px] font-medium"
          >
            Oops! Pesanan Tidak Ditemukan
          </p>
        </div>
      </section>
      <section v-else>
        <NavbarBlank />
        <div
          class="w-full min-h-screen container mt-[72px] md:mt-[102px] lg:mt-[132px]"
        >
          <div
            class="bg-white border border-[#E7E8EC] rounded-[15px] md:max-w-[730px] lg:!max-w-[742px] mx-auto mb-10"
          >
            <header
              class="bg-[#C9F2E9] rounded-t-[15px] relative h-[117px] lg:h-[166px]"
            >
              <img
                src="/images/payment/additional-price.webp"
                :alt="customerData.provider"
                class="w-[150px] md:w-[150px] lg:w-[200px] mx-auto absolute right-1/2 translate-x-1/2 top-2 lg:top-5"
              />
            </header>

            <div class="mt-[60px] lg:mt-[80px] px-4 md:px-6 lg:px-9 pb-8">
              <p
                class="text-center text-[20px] lg:text-[24px] text-primary font-bold"
              >
                Halo Kak
                <span class="capitalize">{{ customerData.name }}</span>
              </p>
              <div
                class="mt-3 lg:mt-2 text-gray-secondary text-justify text-xs md:text-sm lg:text-base"
              >
                <div
                  class="leading-5 lg:leading-[26px] space-y-5 lg:space-y-[26px]"
                >
                  <p>
                    Sebelumnya kami mengucapkan terimakasih Kakak sudah memilih
                    dan setia menggunakan Seakun. Kami sangat mengapresiasi dan
                    menghargai dukungan kakak selama ini.
                  </p>
                  <div>
                    <p v-if="customerData.reason === 'kurs'">
                      Sehubungan dengan adanya kenaikan kurs dollar, sehingga
                      mempengaruhi kenaikan biaya langganan
                      {{ customerData.provider }} per tanggal
                      <span class="font-bold">
                        {{ customerData.start_date }}.</span
                      >
                    </p>
                    <p v-else>
                      Sehubungan dengan adanya kebijakan baru dari
                      {{ customerData.provider }}, sehingga mempengaruhi
                      kenaikan biaya langganan {{ customerData.provider }} per
                      tanggal
                      <span class="font-bold">
                        {{ customerData.start_date }}.</span
                      >
                    </p>
                    <p>
                      Maka dari itu sesuai dengan term of use Seakun.id
                      <span>
                        (<a
                          href="https://seakun.id/terms-of-use"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="text-[#00B5D4]"
                          >https://seakun.id/terms-of-use</a
                        >),</span
                      >
                      penambahan biaya berlangganan dibebankan kembali ke
                      pengguna sebesar sisa
                      {{ durationText }}
                      dari masa berlangganannya dikali dengan kenaikan harga per
                      {{ durationText }}.
                    </p>
                  </div>
                  <p>
                    Total sisa
                    {{ durationText }}
                    berlangganan kakak sebanyak
                    <span class="font-bold"
                      >{{ customerData.duration }} {{ durationText }}.
                    </span>
                    Kenaikan biaya perbulan untuk
                    {{ customerData.provider }} sebesar {{ additionalPrice }}.
                    Maka total sisa biaya berlangganan yang harus ditransfer
                    kembali ke Seakun.id sebesar
                    <span class="font-bold italic"
                      >{{ toRupiah(customerData.price) }}.</span
                    >
                    Silahkan melakukan pembayaran berikut.
                  </p>
                </div>
              </div>
              <div
                class="bg-[#ECFFFB] border-[#B8EADF] rounded-lg text-xs md:text-sm py-2 md:py-3 lg:py-5 px-4 md:px-5 lg:px-6 mt-4"
              >
                <section class="flex justify-between items-center">
                  <img
                    :src="logoSrc(customerData)"
                    :alt="customerData.provider"
                    class="w-[58px] md:w-[70px] lg:w-[90px]"
                  />
                  <p class="font-medium text-[#474747]">
                    {{ customerData.order }}
                  </p>
                </section>
                <hr class="border-[#DCF1ED] my-2 md:my-3" />
                <section class="flex justify-between items-center">
                  <p class="font-medium">Sisa pembayaran</p>
                  <p class="font-semibold">
                    {{ toRupiah(customerData.price) }}
                  </p>
                </section>
              </div>
              <div>
                <Button
                  class="min-w-full bg-primary text-white text-base font-bold py-[14px] mt-6"
                  @click="createInvoice"
                  :is-loading="isLoadingCreateInvoice"
                  >Bayar Sekarang</Button
                >
                <div
                  v-show="customerData.reference_url"
                  class="mt-6 text-xs md:text-sm lg:text-base text-center"
                >
                  <p class="text-center leading-5 lg:leading-6">
                    Informasi kenaikan harga dari
                    {{ customerData.provider }} dapat diakses
                    <br class="sm:hidden" />
                    melalui
                    <br class="hidden sm:block" />
                    <span>
                      <a
                        :href="customerData.reference_url"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="text-[#00B5D4]"
                      >
                        {{ customerData.reference_url }}</a
                      >.
                    </span>
                  </p>
                  <p class="mt-6">Terima kasih atas perhatiannya.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script>
import KebabLoader from '~/components/atoms/KebabLoader';
import OrderService from '~/services/OrderServices';
import NavbarBlank from '~/components/mollecules/NavbarBlankOld';
import Button from '~/components/atoms/Button';
import { toRupiah } from '../../helpers/utils';
export default {
  components: {
    KebabLoader,
    NavbarBlank,
    Button,
  },
  data() {
    return {
      OrderService,
      isLoadingCreateInvoice: false,
      orderNumber: null,
      isFecthingAdditionalPayment: true,
      customerData: null,
    };
  },
  computed: {
    durationText() {
      const { duration_type } = this.customerData;
      if (duration_type) {
        return duration_type === 'month' ? 'bulan' : 'hari';
      }
      return '';
    },
    additionalPrice() {
      const { addition } = this.customerData;
      if (addition) {
        const price = this.toRupiah(addition);
        return price;
      }
      return 'Rp.0';
    },
  },
  mounted() {
    this.OrderService = new OrderService(this);
    const { order } = this.$route.query;
    this.orderNumber = order;
    this.getExtraPayment();
  },
  methods: {
    toRupiah,
    async getExtraPayment() {
      try {
        this.isFecthingAdditionalPayment = true;
        const { OrderService } = this;
        const extraPaymentRes = await OrderService.getYoutubeExtraPayment(
          this.orderNumber
        );
        if (extraPaymentRes?.data?.data) {
          this.customerData = extraPaymentRes.data.data;
        } else {
          this.$alert.show({
            status: 'error',
            title: 'Error',
            message: 'Pesanan tidak ditemukan',
          });
        }
      } catch (error) {
        console.log('error', error);
        this.$alert.show({
          status: 'error',
          title: 'Terjadi kesalahan',
          message: 'Silahkan coba beberapa saat lagi',
        });
      } finally {
        this.isFecthingAdditionalPayment = false;
      }
    },
    async createInvoice() {
      try {
        this.isLoadingCreateInvoice = true;
        const { OrderService } = this;
        const payload = {
          orderNumber: this.orderNumber,
        };
        const create = await OrderService.createInvoice(payload);
        if (create.data) {
          const { data } = create.data;
          const invoiceLink = data.invoiceUrl;
          window.location.href = invoiceLink;
        } else {
          throw new Error(create);
        }
      } catch (error) {
        console.log(error);

        this.$alert.show({
          status: 'error',
          title: 'Terjadi kesalahan',
          message: 'Silahkan coba beberapa saat lagi',
        });
      } finally {
        this.isLoadingCreateInvoice = false;
      }
    },
    logoSrc({ slug }) {
      return `/images/product/brand/${slug}.png`;
    },
  },
};
</script>

<style></style>
