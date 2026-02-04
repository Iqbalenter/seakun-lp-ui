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
          :text="merchandise?.name"
          link-home="/merchandise"
          classText="line-clamp-1	text-[12px] leading-[14px] md:text-[14px] md:leading-[16px]"
        />
      </div>
      <div class="block lg:flex gap-5 mt-4">
        <div class="block md:flex md:w-[752px] gap-5">
          <div class="md:w-[350px] rounded-xl">
            <div
              v-if="!selectedImage"
              class="shimmer-loader h-[204px] md:h-[320px] w-full rounded-xl"
            ></div>
            <div
              @click="onClikImage()"
              v-else
              class="min-w-[320px] md:w-[350px] h-[262px] md:h-[320px] bg-[#AFE8DC] rounded-xl cursor-pointer"
            >
              <img
                class="w-full md:w-[350px] h-[262px] md:h-[320px] object-cover rounded-xl"
                :src="selectedImage"
                :alt="selectedImage"
              />
            </div>
            <div
              class="flex gap-3 mt-4 w-full overflow-x-auto overflow-y-hidden"
            >
              <div
                v-for="(image, id) in merchandise.productImages"
                class="bg-[#AFE8DC] rounded-[6px] cursor-pointer w-[46px] h-[46px] flex-shrink-0"
                :class="
                  selectedImage == image.fileUrl
                    ? 'border border-[#08A081]'
                    : ''
                "
              >
                <img
                  :src="`${image.fileUrl}`"
                  :alt="`${image.fileName}`"
                  @click="changeImage(image.fileUrl)"
                  class="w-[46px] h-[46px] rounded-[6px] object-cover"
                />
              </div>
            </div>
          </div>
          <div class="md:w-[382px]">
            <div
              class="inline-block rounded-[40px] bg-[#F6F6BE] py-1 px-3 text-[11px] md:text-[14px] font-medium leading-[13px] md:leading-[16px] w-[78px] h-[25px] mt-4 md:mt-0"
            >
              Preorder
            </div>
            <div
              class="font-bold text-[18px] md:text-[24px] leading-6 md:leading-7 mt-3"
            >
              {{ merchandise.name }}
            </div>
            <div class="flex justify-between mt-3">
              <div
                class="text-[#08A081] font-bold text-[16px] md:text-[24px] leading-[26px] md:leading-[40px]"
              >
                {{ currencyFormat(price) }}
              </div>
              <div
                class="text-[#66738F] font-medium text-[12px] md:text-[14px]leading-5 md:leading-6"
              >
                Terjual: {{ merchandise.salesCount }}
              </div>
            </div>
            <div
              class="border border-[#A0A3BD1A] border-opacity-10 mt-4 hidden md:block"
            ></div>
            <div class="mt-4">
              <div
                class="font-medium text-[14px] md:text-[16px] leading-[23px] md:leading-[26px]"
              >
                Pilih Warna
              </div>
              <div class="w-full mt-3">
                <div class="flex flex-wrap gap-3">
                  <div
                    class="relative flex border border-[#DCE1E0] rounded-[6px] px-[14px] py-1 text-[14px] h-[40px] items-center justify-center cursor-pointer"
                    v-for="productVariant in productVariants"
                    :class="[
                      productVariant.iconUrl == productVariantsSelected.iconUrl
                        ? '!border-[#08A081] bg-[#E1F7F2]'
                        : '',
                    ]"
                    @click="changeColor(productVariant)"
                  >
                    <div
                      v-if="productVariant.isActive == 0"
                      class="absolute top-[-11px] right-[-11px] bg-[#E7E8EF] border border-[#D5D7E3] text-[#66738F] text-xs font-bold px-[2.5px] rounded w-[35px] h-[18px] leading-[19px]"
                    >
                      Habis
                    </div>
                    <div class="flex items-center justify-center gap-1">
                      <img
                        v-if="productVariant.iconUrl"
                        :src="`${productVariant.iconUrl}`"
                        alt=""
                        class="w-8 h-6 object-contain"
                      />
                      <div class="font-medium text-[14px] leading-[23px]">
                        {{ productVariant.name }}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="mt-4">
              <div
                class="font-medium text-[14px] md:text-[16px] leading-[23px] md:leading-[26px]"
              >
                Pilih Ukuran
              </div>
              <div class="w-full mt-3">
                <div class="flex flex-wrap gap-3">
                  <div
                    class="w-10 h-[34px] inline-flex border border-[#DCE1E0] rounded-[6px] px-2 py-[8.5px] text-[14px] cursor-pointer text-center justify-center items-center leading-[23px]"
                    v-for="size in productVariantSizes"
                    :class="
                      size.size == productVariantSizesSelected.size
                        ? '!border-[#08A081] bg-[#E1F7F2]'
                        : ''
                    "
                    @click="changeSize(size)"
                  >
                    {{ size.size }}
                  </div>
                </div>
              </div>
            </div>
            <div class="border border-[#A0A3BD1A] mt-4 md:mt-7"></div>
            <div class="mt-2">
              <div class="px-3 flex gap-7">
                <div
                  class="cursor-pointer text-[14px] text-[#66738F] font-medium leading-[23.1px]"
                >
                  Detail
                </div>
              </div>
              <div class="border border-[#A0A3BD1A] mt-2"></div>
              <div class="mt-2 text-[14px] leading-6">
                <div v-html="formatWhatsAppText(merchandise.description)"></div>
              </div>
            </div>
          </div>
        </div>
        <div class="md:w-[352px]">
          <div
            class="hidden lg:block border-[0.5px] rounded-lg px-[20px] py-[16px] border-[#66738F80]"
          >
            <div class="font-semibold text-[16px] leading-[22px]">
              Detail Pesanan
            </div>
            <div class="my-3 border border-[#EBF6F4] bg-[#F6FBFA] p-2">
              <div class="flex items-center gap-2">
                <div
                  class="bg-white w-10 h-10 items-center content-center rounded-[6px]"
                >
                  <img
                    v-if="productVariantsSelected.iconUrl"
                    :src="`${productVariantsSelected.iconUrl}`"
                    alt=""
                    class="w-10 h-10 object-contain rounded-[6px]"
                  />
                </div>
                <div class="font-medium text-[14px] leading-[23px]">
                  {{ productVariantsSelected.name }},
                  {{ productVariantSizesSelected.size }}
                </div>
              </div>
            </div>
            <div class="flex justify-between">
              <div
                class="text-[14px] leading-[23px] font-medium flex items-center justify-center"
              >
                Kuantitas
              </div>
              <div class="flex gap-2 items-center content-center">
                <div
                  class="w-8 h-8 border border-[#DCE1E0] p-[6px] cursor-pointer"
                  @click="changeQty('min')"
                >
                  <img src="/images/merchandise/line-md_minus.svg" alt="" />
                </div>
                <div class="font-semibold text-[16px] leading-[22px]">
                  {{ qty }}
                </div>
                <div
                  class="w-8 h-8 border border-[#DCE1E0] p-[6px] cursor-pointer"
                  @click="changeQty('plus')"
                >
                  <img src="/images/merchandise/line-md_plus.svg" alt="" />
                </div>
              </div>
            </div>
          </div>
          <div class="hidden lg:block">
            <div
              class="mt-5 mb-6 flex font-semibold text-[16px] leading-[26px] justify-between"
            >
              <div class="">Total Tagihan</div>
              <div class="text-[#08A081]">{{ currencyFormat(totalPrice) }}</div>
            </div>

            <Button
              add-class="w-full text-base text-white bg-primary py-3 text-center font-bold"
              content-class="flex justify-center items-center gap-1"
              @click="createOrder()"
              :disabled="!isCompleted"
              :is-loading="isLoading"
              ><img
                class="w-[22px] h-[22px]"
                src="/images/merchandise/tabler_shopping-bag.svg"
                alt="loading"
              />
              <span class="!m-0">Pesan Sekarang </span></Button
            >
            <Button
              add-class="w-full text-base py-3 text-center font-bold mb-[12px] mt-3"
              content-class="flex justify-center items-center gap-1"
              variant="secondary"
              @click="onClickShare"
            >
              <img
                class="w-[22px] h-[22px]"
                src="/images/icon/share.svg"
                alt="loading"
              />
              <span class="!m-0">Bagikan</span></Button
            >
          </div>
        </div>
      </div>
      <div
        class="fixed z-30 bottom-0 left-0 bg-[#ffff] py-[10.5px] md:py-5 w-full lg:hidden [box-shadow:4px_0px_4px_0px_rgba(102,115,143,0.2)]"
      >
        <div class="px-[20px] md:w-full md:grid md:grid-cols-2 md:gap-3">
          <div class="flex justify-between items-center mb-2 md:mb-0 md:block">
            <p class="text-sm md:text-base font-medium !leading-[23.1px]">
              Total Tagihan
            </p>
            <p
              class="text-sm md:text-[20px] md:mt-1 font-bold text-primary !leading-[23.1px]"
            >
              {{ currencyFormat(totalPrice) }}
            </p>
          </div>
          <div class="flex gap-2 items-center">
            <Button
              @click="createOrder"
              :disabled="!isCompleted"
              :is-loading="isLoading"
              add-class="w-full text-white bg-primary py-3 md:py-3 text-center font-bold text-[16px] leading-[26px]"
              >Beli Sekarang</Button
            >
          </div>
        </div>
      </div>

      <ModalImage
        :is-show="isShowModalImage"
        @onClose="isShowModalImage = !isShowModalImage"
        :images="merchandise.productImages"
        :selectedImage="selectedImage"
        :title="merchandise.name"
      />
      <ModalShare
        :is-show="isShowModalShare"
        @onClose="isShowModalShare = !isShowModalShare"
        :merchandise="merchandise"
      />
    </div>
  </div>
</template>

<script>
import Breadcrumb from '~/components/atoms/Breadcrumb.vue';
import ModalImage from './views/modal-image.vue';
import ModalShare from './views/modal-share.vue';
import ModalForm from './checkout/views/modal-form.vue';
import NavbarProvider from '~/components/mollecules/NavbarProvider.vue';
import Button from '~/components/atoms/Button.vue';
import { currencyFormat } from '~/helpers/word-transformation';
import MerchandiseServices from '~/services/MerchandiseServices';
export default {
  name: 'Merchandise',
  components: {
    NavbarProvider,
    Breadcrumb,
    Button,
    ModalImage,
    ModalForm,
    ModalShare,
  },
  data() {
    return {
      merchandise: {
        name: '',
        description: '',
        spesification: '',
        salesCount: 0,
        location: 'Medan',
        price: 0,
        productImages: [],
      },
      merchandiseSelected: {
        price: 0,
        color: '',
        size: '',
      },
      productVariants: [],
      productVariantsSelected: {},
      productVariantSizes: [],
      productVariantSizesSelected: {},
      selectedVariant: '',
      isShowModalImage: false,
      isShowModalShare: false,
      isShowModalForm: false,
      isCompleted: false,
      isLoading: false,
      variants: [],
      activeTab: 'detail',
      price: 0,
      totalPrice: 0,
      qty: 1,
      images: [],
      selectedImage: '',
      isOpenMenu: false,
    };
  },
  mounted() {
    this.fetchMerchandise();
  },
  methods: {
    async fetchMerchandise() {
      const params = {
        permalink: this.$route.params.slug,
      };
      this.MerchandiseServices = new MerchandiseServices(this);
      const datas = await this.MerchandiseServices.getDetailMerchandise(params);
      this.merchandise = datas.data.data;

      this.selectedImage = this.merchandise.productImages[0].fileUrl;
      this.merchandise.productVariants.forEach((image) => {
        if (image.imageUrl) {
          this.merchandise.productImages.push({
            fileUrl: image.imageUrl,
            fileName: image.code,
          });
        }
      });

      this.productVariants = this.merchandise.productVariants;

      this.productVariantsSelected = this.productVariants[0];
      this.productVariantSizes = this.productVariantsSelected.productVariantSizes;
      this.productVariantSizesSelected = this.productVariantsSelected.productVariantSizes[0];
      this.countPrice();
      this.calculateTotal();
      if (this.productVariantsSelected.isActive == 1) {
        this.isCompleted = true;
      }
    },
    countPrice() {
      this.price = this.productVariantsSelected.price;
      this.price += this.productVariantSizesSelected.additionalPrice;
    },
    onClickShare() {
      this.isShowModalShare = true;
    },
    openForm() {
      this.isShowModalForm = true;
    },
    onToggleNavbarMenu(isOpen) {
      this.isOpenMenu = isOpen;
    },
    changeImage(img) {
      this.selectedImage = img;
    },
    changeColor(variant) {
      this.productVariantsSelected = variant;
      this.productVariantSizes = this.productVariantsSelected.productVariantSizes;
      this.productVariantSizesSelected = this.productVariantsSelected.productVariantSizes[0];
      if (this.productVariantsSelected.isActive == 1) {
        this.isCompleted = true;
      } else {
        this.isCompleted = false;
      }
      this.countPrice();
      this.calculateTotal();
      if(variant.imageUrl){
        this.selectedImage = variant.imageUrl;
      }
    },
    changeVariant(variant) {
      this.selectedVariant = variant;
    },
    onClickShare() {
      this.isShowModalShare = true;
    },
    changeSize(size) {
      this.productVariantSizesSelected = size;
      this.countPrice();
      this.calculateTotal();
    },
    async createOrder() {
      const accesToken = this.$cookies.get('ATS');
      if (!accesToken) {
        this.$router.push(`/login?from=merchandise`);
        return;
      }
      this.isLoading = true;
      const params = {
        merchandiseProductVariantUid: this.productVariantsSelected.uid,
        merchandiseProductVariantSizeUid: this.productVariantSizesSelected.uid,
        quantity: this.qty,
      };
      this.MerchandiseServices = new MerchandiseServices(this);
      const datas = await this.MerchandiseServices.createOrder(params);
      if (localStorage.getItem('paramsDestination')) {
        let destination = JSON.parse(localStorage.getItem('paramsDestination'));
        destination.orderUid = datas.data.data;
        const dataDestination = await this.MerchandiseServices.updateDestination(
          destination
        );
        if (dataDestination.status == 200) {
          this.$router.push(`/merchandise/checkout/${datas.data.data}`);
        }
      }
      if (datas.status == 200) {
        this.$router.push(`/merchandise/checkout/${datas.data.data}`);
      }
    },
    changeQty(act) {
      if (act == 'min') {
        if (this.qty != 1) {
          this.qty--;
        }
      } else {
        this.qty++;
      }
      this.calculateTotal();
    },
    calculateTotal() {
      this.totalPrice = this.price * this.qty;
    },
    onClikImage() {
      this.isShowModalImage = true;
    },
    currencyFormat,
    formatWhatsAppText(text) {
      if (text) {
        text = text.replace(/\*(.*?)\*/g, '<strong>$1</strong>');

        text = text.replace(/_(.*?)_/g, '<em>$1</em>');

        text = text.replace(/\n- (.*)$/gm, '<li>$1</li>');

        text = text.replace(
          /(<li>.*?<\/li>)+/gs,
          (match) => `<ul class="list-disc pl-4">${match}</ul>`
        );

        text = text.replace(/\t/g, '<span class="indent"></span>');

        text = text.replace(/  /g, '<span class="indent"></span>');

        text = text.replace(/\n/g, '<br>');
      }

      return text;
    },
  },
};
</script>

<style scoped>
.shimmer-loader {
  background: linear-gradient(
    90deg,
    rgba(220, 220, 220, 0.5) 25%,
    rgba(245, 245, 245, 0.8) 50%,
    rgba(220, 220, 220, 0.5) 75%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
}

@keyframes shimmer {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}
</style>