<template>
  <no-ssr>
    <teleport to="body">
      <div
        ref="invoiceContent"
        class="bg-black/60 fixed top-0 bottom-0 left-0 right-0 z-[50] flex items-center justify-center"
      >
        <div class="relative">
          <!-- image accessories-->
          <img
            src="/images/campaign/invoice/paper-right.png"
            alt="paper"
            class="absolute top-0 -right-8 -z-10 w-[35px]"
          />
          <img
            src="/images/campaign/invoice/paper-left.png"
            alt="paper"
            class="absolute top-0 -left-8 -z-10 w-[35px]"
          />

          <!-- image accessories-->

          <!-- Invoice  -->
          <div
            ref="invoice"
            class="container w-[310px] md:w-[417px] bg-white p-[14px] lg:pt-7 text-main text-[10px] md:text-xs lg:text-[14px]"
          >
            <img
              src="/images/campaign/invoice/close.svg"
              alt="close"
              class="w-6 h-6 lg:w-[29px] lg:h-[29px] cursor-pointer absolute -top-4 -right-6 lg:-top-1 lg:-right-[60px]"
              @click="$emit('onClose')"
            />
            <header>
              <img
                src="/images/brand-seakun/seakun.png"
                alt="seakun"
                class="brand__seakun w-[90px] md:w-[100px] lg:w-[120px] mx-auto bg-cover bg-center"
              />
              <p class="mt-2 text-center lg:text-sm">{{ date }}</p>
            </header>
            <div
              class="box__order__saving relative mt-3 bg-center bg-cover text-center py-3 lg:py-[15px] flex flex-col justify-center border border-[#C5E8E1] rounded-lg bg-[#E2F7F3]"
            >
              <!-- image accessories-->
              <img
                src="/images/campaign/invoice/trophy.png"
                alt="trophy"
                class="absolute left-1 top-[5px] w-12 lg:w-[62px]"
              />
              <img
                src="/images/campaign/invoice/coin.png"
                alt="trophy"
                class="absolute right-1 -top-[7px] -bottom-[7px] w-[28px] lg:w-[34px]"
              />
              <!-- image accessories-->
              <p class="lg:text-sm">Berkat Seakun, aku bisa hemat sampai:</p>
              <p
                class="order__saving mt-1 lg:mt-2 text-base md:text-lg lg:text-[24px] font-extrabold text-[#007F65]"
              >
                {{ toRupiah(customerData.orderSaving) }}
              </p>
            </div>
            <div
              v-if="orderList.length > 0"
              class="grid__container grid grid-cols-4 mt-4 gap-2 md:gap-3 border-b border-b-black pb-2 lg:pb-3"
            >
              <header
                ref="header"
                class="table__header col-span-4 grid grid-cols-4 gap-2 md:gap-2 border-t border-b border-black py-1 md:py-2 lg:py-3 font-medium"
              >
                <p>Nomor Order</p>
                <p class="col-span-2 ml-4">Nama Provider</p>
                <p>Total Hemat</p>
              </header>

              <div
                class="order-list-wrapper max-h-[40vh] overflow-scroll hide-scrollbar col-span-4 grid grid-cols-4 gap-2 md:gap-3"
              >
                <section
                  v-for="(item, index) in orderList"
                  :key="index"
                  class="col-span-4 grid grid-cols-4 gap-2 md:gap-3"
                >
                  <p>{{ item?.orderNumber }}</p>
                  <p class="col-span-2 ml-4">
                    {{ item?.packageVariant?.providerName }}
                  </p>
                  <p class="text-right">{{ toRupiah(item.totalSaving) }}</p>
                </section>
              </div>
            </div>
            <div
              v-else
              class="min-h-[190px] md:min-h-[239px] w-full flex flex-col justify-center"
            >
              <img
                src="/images/campaign/invoice/order-not-found.webp"
                alt="not-found"
                class="w-[50px] md:w-[80px] mx-auto"
              />
              <section class="mt-4 text-center leading-[100%]">
                <p class="text-xs md:text-sm font-bold">
                  Oops! Kamu Belum Berhemat
                </p>
                <p class="mt-1 md:mt-0 text-[10px] md:text-sm">
                  Silakan lanjut ke misi berikutnya.
                </p>
              </section>
            </div>
          </div>

          <!-- footer -->
          <div
            class="text-white bg__action absolute -right-5 -left-5 h-[81px] bottom-[-62px] md:bottom-[-65px] bg-cover bg-center -z-10 px-5 pt-7"
          >
            <Button
              v-if="orderList.length > 0"
              label="Download"
              add-class="px-3 !min-w-full"
              @click="downloadImage"
              :is-loading="isDownloadingInvoice"
            />
            <Button
              v-else
              label="Tutup"
              add-class="px-3 !min-w-full"
              @click="$emit('onClose')"
            />
          </div>
        </div>
      </div>
    </teleport>
  </no-ssr>
</template>

<script>
import Button from '../base/Button.vue';
import html2canvas from 'html2canvas';
import Teleport from 'vue2-teleport';
import moment from 'moment';
import { toRupiah } from '~/helpers/utils';
export default {
  components: {
    Button,
    Teleport,
  },
  props: {
    customerData: {
      type: Object,
      default: () => {},
    },
    orderList: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      isDownloadingInvoice: false,
      date: '',
    };
  },
  computed: {
    isIphone() {
      if (process.client) {
        return /iPhone/i.test(navigator.userAgent);
      }
      return false;
    },
  },
  mounted() {
    moment.locale('id');
    this.date = moment().format('dddd, DD/MM/YYYY  HH:mm');
  },
  methods: {
    toRupiah,
    async downloadImage() {
      try {
        this.isDownloadingInvoice = true;

        const invoice = this.$refs.invoice;

        const clone = invoice.cloneNode(true);
        clone.style.position = 'absolute';
        clone.style.top = '0';
        clone.style.left = '-9999px';
        clone.style.zIndex = '-1';
        document.body.appendChild(clone);

        const headerClone = clone.querySelector('.table__header');
        const tableContainer = clone.querySelector('.grid__container');
        const orderRowsContainer = clone.querySelector('.order-list-wrapper');
        const brandImage = clone.querySelector('.brand__seakun');
        const orderSaving = clone.querySelector('.order__saving');
        const boxOrderSaving = clone.querySelector('.box__order__saving');
        const orderRows = orderRowsContainer?.querySelectorAll('section') || [];

        if (headerClone) {
          headerClone.classList.remove('pb-[2px]');
          headerClone.classList.add('pb-[14px]', 'md:pb-4', 'lg:pb-6');
        }
        if (tableContainer) {
          tableContainer.classList.add('pb-4', 'md:pb-5', 'lg:pb-6');
        }
        if (brandImage) {
          brandImage.classList.add('-mb-3');
        }
        if (orderSaving) {
          orderSaving.classList.add('!m-0');
        }
        if (boxOrderSaving) {
          boxOrderSaving.classList.remove('flex');
          boxOrderSaving.classList.add('!pb-4', 'lg:!pb-6');
        }

        if (orderRows.length > 10) {
          for (let i = 10; i < orderRows.length; i++) {
            orderRows[i].remove();
          }

          const note = document.createElement('section');
          note.className =
            'col-span-4 text-center italic text-[10px] md:text-xs lg:text-sm mt-1';
          note.textContent = `dan ${orderRows.length - 10} orderan lainnya`;

          clone.querySelector('.grid__container').appendChild(note);
        }
        if (orderRowsContainer) {
          orderRowsContainer.style.maxHeight = 'none';
          orderRowsContainer.style.overflow = 'visible';
        }
        await this.$nextTick();
        await document.fonts.ready;
        void clone.offsetHeight;

        const images = clone.querySelectorAll('img');

        await Promise.all(
          Array.from(images).map((img) => {
            if (img.complete) return;
            return new Promise((resolve) => {
              img.onload = img.onerror = resolve;
            });
          })
        );

        const canvas = await html2canvas(clone, {
          scale: window.devicePixelRatio || 2,
          useCORS: true,
          allowTaint: false,
          backgroundColor: '#ffffff',
        });

        document.body.removeChild(clone);

        const link = document.createElement('a');
        link.download = 'invoice.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
      } catch (error) {
        console.error('Gagal download invoice:', error);
      } finally {
        this.isDownloadingInvoice = false;
      }
    },
  },
};
</script>

<style>
.savings__amount {
  background-image: url('/images/campaign/invoice/background-amount.webp');
}
.bg__action {
  background-image: url('/images/campaign/invoice/machine.webp');
}
</style>
