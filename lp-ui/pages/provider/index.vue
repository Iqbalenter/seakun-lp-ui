<template>
  <div class="!text-main bg-[#ffff]">
    <NavbarProvider
      v-show="!isWebview"
      @toggleMenu="onToggleNavbarMenu"
      @clickShare="onClickShare"
    />
    <div
      v-if="isOpenMenu"
      class="fixed z-40 top-0 left-0 w-full h-screen bg-black/40"
    ></div>
    <div
      class="px-[20px] md:w-full md:container pb-28"
      :class="isWebview ? 'pt-5' : 'pt-20'"
    >
      <div class="flex items-center gap-2 text-sm md:pt-4" v-show="!isWebview">
        <Breadcrumb :text="provider.name" :linkHome="'/#product-digital'" />
      </div>
      <!-- banner -->
      <template v-if="!isLoading">
        <div
          v-if="selectedPackage"
          class="mt-4 rounded-[10px] w-full xl:h-auto flex justify-center items-center relative"
        >
          <img
            class="!object-contain w-full xl:w-full xl:h-auto"
            :src="
              screenWidth >= 768
                ? priceScheme?.screenshot
                : priceScheme?.screenshotMobile
            "
            alt="provider price"
          />
        </div>
        <div
          v-else
          class="mt-4 rounded-[10px] w-full h-[204px] xl:h-auto overflow-hidden flex justify-center items-center"
        >
          <img
            class="!object-contain max-h-full max-w-full xl:w-full xl:h-auto"
            :src="
              screenWidth >= 768
                ? '/images/price-scheme/desktop/not-active.webp'
                : '/images/price-scheme/mobile/not-active.webp'
            "
            alt="provider not active"
          />
        </div>
      </template>
      <template v-else>
        <div
          class="mt-4 rounded-[10px] w-full h-[204px] overflow-hidden border flex justify-center items-center shimmer"
        ></div>
      </template>
      <!-- banner -->

      <div class="lg:flex lg:justify-between">
        <div class="lg:w-[732px]">
          <div
            v-if="!isLoading"
            class="mt-4 lg:mt-8 flex justify-between items-center"
          >
            <div class="flex items-center gap-1 lg:gap-3">
              <img
                class="h-[20px] lg:h-[40px] shrink-0"
                :src="logoSrc(provider.slug)"
                alt="provider logo"
              />
              <p class="text-[18px] lg:text-[24px] font-bold whitespace-nowrap">
                {{ provider.name }}
              </p>
              <template
                v-if="
                  selectedVariant?.flashSale &&
                  selectedVariant?.flashSale?.isActive === 1
                "
              >
                <img
                  v-if="!isFlashSaleAvailable"
                  src="/images/flash-sale/label-soldout.webp"
                  alt="sold-out"
                  class="w-[90px] sm:w-[110px] lg:w-[180px]"
                />
                <img
                  v-else-if="isFlashSaleEnded"
                  src="/images/flash-sale/flash-sale-ended.webp"
                  alt="sold-out"
                  class="w-[118px] sm:w-[130px] lg:w-[250px]"
                />
                <img
                  v-else
                  src="/images/campaign/landing-page/on-sale-pdp.webp"
                  alt="on-sale"
                  class="w-[100px] sm:w-[110px] lg:w-[142px]"
                />
              </template>
            </div>
            <div
              v-if="selectedPackage && selectedPackage.po == 1"
              class="text-[12px] lg:text-[14px] bg-[#F6F6BE] rounded-full px-3 py-1 font-medium shrink-0 text-black"
            >
              Preorder
            </div>
          </div>
          <div v-else class="mt-4 lg:mt-8 flex items-center gap-2 lg:gap-3">
            <div
              class="shimmer w-[30px] lg:w-[40px] h-[30px] lg:h-[40px] !rounded-full !overflow-hidden"
            ></div>
            <div class="shimmer h-4 lg:h-5 w-[100px] lg:w-[200px]"></div>
          </div>

          <div
            v-if="!isLoading && selectedPackage"
            class="mt-[12px] lg:mt-[16px] flex justify-between items-center"
          >
            <div class="flex items-center gap-2">
              <DiscountLabel
                :amount="priceScheme?.normalPrice"
                v-if="priceScheme?.normalPrice"
              />
              <p class="text-primary font-bold lg:text-[24px]">
                {{
                  currencyFormat(
                    selectedVariant.uid
                      ? selectedVariant.grandTotal
                      : selectedPackage.variants[0].grandTotal
                  )
                }}<span
                  class="lg:text-[20px] text-[14px] text-black font-normal"
                  >/
                  {{
                    selectedMonth === 0
                      ? selectedPackage.variants[0].duration
                      : selectedMonth
                  }}
                  bulan</span
                >
              </p>
            </div>
            <div
              role="button"
              @click="isShowPriceScheme = !isShowPriceScheme"
              class="flex items-center gap-1 lg:hidden"
            >
              <p class="text-[#66738F] text-[12px]">Skema Harga</p>
              <img
                :class="{ 'rotate-180': isShowPriceScheme }"
                src="/images/icons/atoms/chevron-gray.svg"
                alt="chevron"
              />
            </div>
          </div>

          <div
            class="transition-all ease-in-out duration-200"
            :class="`${
              !isLoading && selectedPackage && isShowPriceScheme
                ? 'opacity-100 h-auto mt-[12px]'
                : 'max-h-0 opacity-0'
            }`"
          >
            <div class="rounded-[8px] p-[12px] border border-[#66738F80]/50">
              <p class="text-[#66738F] text-[12px]">Skema Harga</p>
              <div
                v-for="(info, id) in priceScheme?.informations"
                :key="id"
                class="text-xs mt-1"
                :class="`${
                  id == priceScheme?.informations.length - 1 ? 'font-bold' : ''
                }`"
              >
                <div
                  v-if="info.isHaveTooltip"
                  class="flex items-center justify-between"
                >
                  <div class="flex items-start justify-center gap-1">
                    <p>{{ info.title }}</p>
                    <div
                      @mouseenter="isShowTooltipMobile = true"
                      @mouseleave="isShowTooltipMobile = false"
                      @click="isShowTooltipMobile = !isShowTooltipMobile"
                      class="relative"
                    >
                      <img
                        src="/images/icon/fe_question.svg"
                        alt="fe_question"
                        class="w-[14px] h-[14px] cursor-pointer"
                      />
                      <DarkTooltip
                        :is-show="isShowTooltipMobile"
                        bottom="32px"
                        width="!w-[260px]"
                        position="left-center"
                        :title="'Biaya Aktivasi Email'"
                        :message="'Biaya aktivasi email adalah biaya yang diperlukan oleh Seakun untuk melakukan proses pendaftaran dan verifikasi email dengan OTP berbayar.'"
                      />
                    </div>
                  </div>
                  <p class="text-right">{{ info.value }}</p>
                </div>
                <div v-else class="flex items-center justify-between">
                  <p>{{ info.title }}</p>
                  <p class="text-right">{{ info.value }}</p>
                </div>
              </div>
            </div>
          </div>

          <div class="mt-4">
            <h3 class="text-sm lg:text-base font-medium">Pilih Paket</h3>
            <div
              v-if="!isLoading"
              class="mt-[12px] grid grid-cols-3 gap-[12px]"
            >
              <PackageCard
                v-for="(pkg, id) in packages"
                :key="id"
                :pkg="pkg"
                :provider="provider"
                :selected-package="selectedPackage"
                @onSelectPackage="onSelectPackage"
              />
            </div>
            <div v-else class="flex items-center gap-[12px] mt-[12px]">
              <PackageCardShimmer />
              <PackageCardShimmer />
            </div>
          </div>

          <!-- menu variant for mobile -->
          <div
            v-if="!isLoading && selectedPackage"
            class="mt-4 lg:hidden relative"
          >
            <h3 class="text-sm font-medium">Pilih Durasi Berlangganan</h3>
            <div class="mt-[12px] grid grid-cols-3 gap-[12px] relative">
              <div
                v-for="(variant, id) in selectedPackage.variants"
                :key="id"
                class="relative"
              >
                <img
                  v-if="
                    variant.flashSale &&
                    variant.flashSale.isActive === 1 &&
                    hasFlashSaleQuota(variant)
                  "
                  src="/images/flash-sale/flash.png"
                  alt="flash-sale"
                  class="absolute -top-2 right-1 w-[22px] z-10"
                />
                <div class="variant-item-btn rounded-[6px]">
                  <!-- Flash Sale Animation -->
                  <div
                    :class="{
                      'variant-active':
                        variant.flashSale &&
                        variant.flashSale.isActive === 1 &&
                        hasFlashSaleQuota(variant),
                    }"
                  >
                    <div
                      @click="onSelectVariant(variant)"
                      class="rounded-[6px] h-[37px] flex justify-center items-center gap-[4px]"
                      :class="`${
                        variant.uid == selectedVariant.uid
                          ? 'bg-[#DFF6F2] cursor-pointer '
                          : ' bg-[#F6FBFA] cursor-pointer '
                      }`"
                    >
                      <img
                        :src="`/images/icons/atoms/${
                          variant.uid == selectedVariant.uid
                            ? 'radio-button-active'
                            : 'radio-button'
                        }.svg`"
                        alt="radio"
                      />
                      <p class="text-sm text-[#66738F]">
                        {{ variant.duration }} Bulan
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <!-- menu variant for mobile -->

          <div v-if="!isLoading && selectedPackage" class="mt-4 relative">
            <h3 class="text-sm lg:text-base font-medium">Benefit</h3>
            <div class="mt-[12px] space-y-[8px] lg:space-y-[10px] relative">
              <div
                v-for="(benefit, id) in selectedVariant.benefits"
                :key="id"
                class="flex gap-[8px] lg:gap-[12px] items-start relative"
              >
                <img
                  class="w-[18px] lg:w-[20px]"
                  src="/images/icons/atoms/checked-green-2.svg"
                  alt="benefit"
                />
                <p class="text-[12px] lg:text-[14px] max-w-[90%]">
                  {{ benefit.description }}
                </p>
              </div>
            </div>
          </div>

          <div v-if="!isLoading && selectedPackage" class="mt-4 lg:mt-8">
            <TableInformationRekafin v-if="isRekafin" />
            <TableInformation
              v-else
              :providerUid="providerUid"
              :providerSlug="providerSlug"
              :selectedPackage="selectedPackage"
              :priceScheme="priceScheme"
            />
          </div>
        </div>

        <!-- right sidebar for desktop -->
        <div class="hidden lg:block mt-8 w-[352px]">
          <div class="border rounded-[8px] p-4">
            <p class="font-medium">Skema Harga</p>
            <div
              v-for="(info, id) in priceScheme?.informations"
              :key="id"
              class="text-sm mt-1"
              :class="`${
                id == priceScheme?.informations.length - 1 ? 'font-bold' : ''
              }`"
            >
              <div
                v-if="info?.isHaveTooltip"
                class="flex items-center justify-between"
              >
                <div class="flex items-center justify-center gap-1">
                  <p>{{ info.title }}</p>
                  <div
                    @mouseenter="isShowTooltip = true"
                    @mouseleave="isShowTooltip = false"
                    @click="isShowTooltip = !isShowTooltip"
                    class="relative"
                  >
                    <DarkTooltip
                      :is-show="isShowTooltip"
                      bottom="30px"
                      width="w-[317px] "
                      position="center"
                      :title="'Biaya Aktivasi Email'"
                      :message="'Biaya aktivasi email adalah biaya yang diperlukan oleh Seakun untuk melakukan proses pendaftaran dan verifikasi email dengan OTP berbayar.'"
                    />
                    <img
                      src="/images/icon/fe_question.svg"
                      alt="fe_question"
                      class="w-[18px] h-[18px] cursor-pointer"
                    />
                  </div>
                </div>
                <p class="text-right">{{ info.value }}</p>
              </div>
              <div v-else class="flex items-center justify-between">
                <p>{{ info.title }}</p>
                <p class="text-right">{{ info.value }}</p>
              </div>
            </div>
          </div>

          <div v-if="!isLoading && selectedPackage" class="mt-5 relative">
            <h3 class="font-medium">Pilih Durasi Berlangganan</h3>
            <div class="mt-[12px] grid grid-cols-2 gap-[16px] relative">
              <div
                v-for="(variant, id) in selectedPackage.variants"
                :key="id"
                class="relative"
              >
                <!-- FLash Sale Icon -->
                <img
                  v-if="
                    variant.flashSale &&
                    variant.flashSale.isActive === 1 &&
                    hasFlashSaleQuota(variant)
                  "
                  src="/images/flash-sale/flash.png"
                  alt="flash-sale"
                  class="absolute -top-2 right-1 w-[30px] z-10"
                />
                <div class="variant-item-btn rounded-lg">
                  <!-- Flash Sale Animation -->
                  <div
                    :class="{
                      'variant-active':
                        variant.flashSale &&
                        variant.flashSale.isActive === 1 &&
                        hasFlashSaleQuota(variant),
                    }"
                  >
                    <div
                      @click="onSelectVariant(variant)"
                      class="h-[37px] flex justify-center items-center gap-[4px] rounded-lg"
                      :class="`${
                        variant.uid == selectedVariant.uid
                          ? 'bg-[#DFF6F2] cursor-pointer  '
                          : ' bg-[#F6FBFA] cursor-pointer  '
                      }`"
                    >
                      <img
                        :src="`/images/icons/atoms/${
                          variant.uid == selectedVariant.uid
                            ? 'radio-button-active'
                            : 'radio-button'
                        }.svg`"
                        alt="radio"
                      />

                      <p
                        class="text-sm"
                        :class="`${
                          variant.uid == selectedVariant.uid
                            ? 'text-primary'
                            : 'text-[#66738F]'
                        }`"
                      >
                        {{ variant.duration }} Bulan
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            v-if="!isLoading && selectedPackage"
            class="mt-[20px] mb-[24px] flex justify-between items-center"
          >
            <p class="font-medium">Total Biaya</p>
            <p class="text-primary font-bold">
              <template
                v-if="selectedVariant?.flashSale && isFlashSaleAvailable"
              >
                <span class="text-[#66738F] line-through font-normal text-sm">
                  {{ currencyFormat(selectedVariant.grandTotal) }}
                </span>
                {{ currencyFormat(selectedVariant?.flashSale?.price) }}
              </template>
              <template v-else>
                {{ currencyFormat(selectedVariant.grandTotal) }}
              </template>
            </p>
          </div>
          <div
            class="flex gap-3 mt-6"
            v-if="selectedPackage && selectedPackage.active == 0"
          >
            <Button
              @click="onClickAddWishlist"
              add-class="w-[170px] h-[46px] text-base py-3 text-center font-bold mb-[12px] !p-0"
              content-class="flex justify-center items-center gap-1"
              variant="secondary"
            >
              <img
                v-if="isLoadingAddWishlist"
                class="animate-spin"
                src="/images/icons/atoms/loading.svg"
                alt="loading"
              />
              <img
                v-else
                :src="`/images/icons/atoms/bell-${
                  selectedPackage && selectedPackage.isWishlist === 1
                    ? 'filled'
                    : 'empty'
                }.svg`"
                alt="bell"
              />
              <span class="!m-0">{{
                selectedPackage && selectedPackage.isWishlist === 1
                  ? 'Pengingat aktif'
                  : 'Ingatkan saya'
              }}</span></Button
            >
            <Button
              add-class="w-[170px] h-[46px] text-base py-3   text-center font-bold mb-[12px]"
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

          <Button
            @click="handleClick"
            add-class="w-full text-base text-white bg-primary py-3 text-center font-bold"
            :disabled="selectedPackage && selectedPackage.active == 0"
            :is-loading="isLoadingCreateOrder"
            >{{
              selectedPackage && selectedPackage.active == 1
                ? 'Pesan'
                : 'Slot sedang penuh'
            }}</Button
          >
          <Button
            v-if="selectedPackage && selectedPackage.active != 0"
            @click="onClickShare"
            add-class="w-full text-base py-3 text-center font-bold mb-[12px] mt-3"
            content-class="flex justify-center items-center gap-1"
            variant="secondary"
          >
            <img
              class="w-[22px] h-[22px]"
              src="/images/icon/share.svg"
              alt="loading"
            />
            <span class="!m-0">Bagikan</span></Button
          >
        </div>
        <!-- right sidebar for desktop -->
      </div>
    </div>
    <!-- sticky bottom menu for mobile -->
    <div
      class="fixed z-30 bottom-0 left-0 bg-[#ffff] py-3 md:py-5 w-full lg:hidden shadowed"
    >
      <div class="px-[20px] md:w-full md:grid md:grid-cols-2 md:gap-3">
        <div
          v-if="!isLoading && selectedPackage"
          class="flex justify-between items-center mb-2 md:mb-0 md:block"
        >
          <p class="text-sm md:text-base font-medium">Total Biaya</p>

          <p class="text-sm md:text-[20px] md:mt-1 font-bold text-primary">
            <template v-if="selectedVariant?.flashSale && isFlashSaleAvailable">
              <span class="text-[#66738F] line-through font-normal text-xs">
                {{ currencyFormat(selectedVariant.grandTotal) }}
              </span>
              {{ currencyFormat(selectedVariant?.flashSale?.price) }}
            </template>
            <template v-else>
              {{ currencyFormat(selectedVariant.grandTotal) }}
            </template>
          </p>
        </div>
        <div class="flex gap-2 items-center">
          <Button
            @click="handleClick"
            add-class="w-full text-white bg-primary py-3 md:py-3 text-center font-bold"
            :disabled="
              isLoading || (selectedPackage && selectedPackage.active == 0)
            "
            :is-loading="isLoadingCreateOrder"
            >{{
              selectedPackage && selectedPackage.active == 1
                ? 'Pesan'
                : 'Slot sedang penuh'
            }}</Button
          >
          <button
            v-if="selectedPackage && selectedPackage.active == 0"
            @click="onClickAddWishlist"
            class="shrink-0 w-[50px] h-[50px] flex items-center justify-center border-2 border-primary bg-white rounded-[8px]"
          >
            <img
              class="animate-spin"
              v-if="isLoadingAddWishlist"
              src="/images/icons/atoms/loading.svg"
              alt="loading"
            />
            <img
              v-else
              :src="`/images/icons/atoms/bell-${
                selectedPackage && selectedPackage.isWishlist === 1
                  ? 'filled'
                  : 'empty'
              }.svg`"
              alt="wishlist bell"
            />
          </button>
        </div>
      </div>
    </div>
    <!-- sticky bottom menu for mobile -->

    <ModalWishlist
      :is-show="isShowModalWishlist"
      @onClose="isShowModalWishlist = !isShowModalWishlist"
    />
    <ModalShare
      :is-show="isShowModalShare"
      @onClose="isShowModalShare = !isShowModalShare"
      :provider="provider"
      :variant="selectedVariant"
    />
    <ModalBlocked
      :is-show="isShowModalBlocked"
      @onClose="isShowModalBlocked = !isShowModalBlocked"
    />

    <ModalTermsAndConditions
      :is-show="isShowModalTermsAndConditions"
      @onClose="isShowModalTermsAndConditions = !isShowModalTermsAndConditions"
      :info="priceScheme?.termsAndConditions"
      :is-loading="isLoadingCreateOrder"
      @onOrder="onClickOrder"
      :is-host="selectedPackage?.host === 1"
    />
    <PopupConfirmation
      :is-show="isShowPopupConfirmation"
      :is-loading="isLoadingCreateOrder"
      :provider="provider"
      :package="selectedPackage"
      @onClose="isShowPopupConfirmation = !isShowPopupConfirmation"
      @onOrder="fetchOrder"
    />
    <ModalCreateAccountRekafin
      v-if="isRekafinCreateAccountModalOpen"
      :isShow="isRekafinCreateAccountModalOpen"
      @onClose="isRekafinCreateAccountModalOpen = false"
      @onSubmit="onClickOrderRekafin"
      :is-loading="isLoadingCreateOrder"
    />
    <ModalCapcutSelectDevice
      :show-modal="showModalCapcutSelectDevice"
      @onClose="showModalCapcutSelectDevice = !showModalCapcutSelectDevice"
      @click-order="fetchOrder"
      :loading="isLoadingCreateOrder"
    />
  </div>
</template>

<script>
import NavbarProvider from '~/components/mollecules/NavbarProvider.vue';
import { providerList } from '~/constants/price-scheme';
import { currencyFormat } from '~/helpers/word-transformation';
import MasterService from '~/services/MasterServices';
import Button from '~/components/atoms/Button.vue';
import { mapActions, mapGetters } from 'vuex';
import Breadcrumb from '../../components/atoms/Breadcrumb.vue';
import PackageCard from './views/pkg-card.vue';
import PackageCardShimmer from './views/pkg-card-shimmer.vue';
import { authorizeWebview } from '~/helpers/httpRequest';
import ModalWishlist from './views/modal-wishlist.vue';
import ModalShare from './views/modal-share.vue';
import ModalTermsAndConditions from './views/modal-terms-and-conditions.vue';
import ModalBlocked from './views/modal-blocked.vue';
import PopupConfirmation from './views/popup-confirmation.vue';
import { providersRequireProfileInformation } from '~/constants/order';
import DarkTooltip from '~/components/atoms/DarkTooltip.vue';
import CustomerService from '~/services/CustomerServices';
import { getWebviewStatus } from '../../helpers/utils';
import { requireLogin } from '~/helpers/utils';
import TableInformation from './views/table-information.vue';
import DiscountLabel from './views/discount-label.vue';
import TableInformationRekafin from './views/rekafin/table-information-rekafin.vue';
import ModalCreateAccountRekafin from './views/rekafin/modal-create-account-rekafin.vue';
import ModalCapcutSelectDevice from './views/modal-capcut-select-device.vue';

export default {
  components: {
    NavbarProvider,
    DarkTooltip,
    Button,
    Breadcrumb,
    PackageCard,
    PackageCardShimmer,
    ModalWishlist,
    ModalShare,
    ModalTermsAndConditions,
    PopupConfirmation,
    ModalBlocked,
    TableInformation,
    DiscountLabel,
    TableInformationRekafin,
    ModalCreateAccountRekafin,
    ModalCapcutSelectDevice,
  },
  data() {
    return {
      isShowTooltip: false,
      isShowTooltipMobile: false,
      CustomerService,
      MasterService,
      providersRequireProfileInformation,
      providerSlug: '',
      providerUid: '',
      priceScheme: {},
      providerList,
      screenWidth: 0,
      isWebview: true,
      paramProfiderDetail: {
        uid: '',
        UserUid: '',
        slug: '',
      },
      provider: {},
      packages: [],
      selectedPackage: null,
      selectedVariant: null,
      customerData: null,
      selectedMonth: 0,
      packageVariantUid: '',
      isLoading: true,
      orderScheme: [],
      isShowPriceScheme: false,
      isOpenMenu: false,
      isLoadingAddWishlist: false,
      isShowModalWishlist: false,
      isShowModalBlocked: false,
      isShowModalShare: false,
      isShowModalTermsAndConditions: false,
      isShowPopupConfirmation: false,
      isFlashSaleEnded: false,
      isAlreadyBoughtFlashSale: false,
      isRekafinCreateAccountModalOpen: false,
      showModalCapcutSelectDevice: false,
    };
  },
  computed: {
    ...mapGetters({
      isLoadingCreateOrder: 'getLoadingCreateOrder',
    }),
    isDiscount() {
      return this.provider?.isDiscount === 1 || false;
    },
    hasFlashSale() {
      const fs = this.selectedVariant?.flashSale;

      if (!fs) return false;

      if (Object.keys(fs).length === 0) return false;

      return true;
    },
    isFlashSaleAvailable() {
      const flashSale = this.selectedVariant?.flashSale;
      if (!flashSale) return false;
      if (this.isFlashSaleEnded) return false;
      if (this.isAlreadyBoughtFlashSale) return false;

      const { quotaLimit = 0, quotaSold = 0 } = flashSale;

      return quotaLimit > quotaSold;
    },
    isRekafin() {
      return this.provider?.slug === 'rekafin';
    },
  },
  beforeMount() {
    this.isWebview = getWebviewStatus();
  },
  mounted() {
    this.MasterService = new MasterService(this);
    this.CustomerService = new CustomerService(this);
    this.initData();

    this.screenWidth = this.$screenSize.getScreenWidth();

    this.removeResizeListener = this.$screenSize.onScreenWidthChange(
      (width) => {
        this.screenWidth = width;
      }
    );
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.handleScrollEffect);
    if (this.removeResizeListener) {
      this.removeResizeListener();
    }
  },
  methods: {
    ...mapActions({
      createOrder: 'createOrder',
      setLoadingCreateOrder: 'setLoadingCreateOrder',
      fetchFlashSaleData: 'flashSale/fetchFlashSaleData',
    }),
    requireLogin,
    async initData() {
      const { ats, rts, id, name } = this.$route.query;
      if (ats && rts) {
        await authorizeWebview(this, ats, rts);
      }
      const userUid = this.$cookies.get('uid');
      this.paramProfiderDetail.UserUid = userUid ? userUid : '';
      this.providerUid = id;
      this.paramProfiderDetail.uid = id;
      this.paramProfiderDetail.slug = name;
      this.getProviderDetail();
      this.setUserData();
    },
    async onClickAddWishlist() {
      const userUid = this.$cookies.get('uid');
      const isLogedIn = requireLogin(this);

      if (!isLogedIn) {
        this.$alert.show({
          status: 'error',
          title: 'Kamu belum login',
          message: 'Harap login untuk mengaktifkan pengingat',
          duration: 6000,
        });
        // setTimeout(() => {
        //   this.$router.push('/login');
        // }, 6000);
        return;
      }

      if (this.selectedPackage.isWishlist === 1) {
        this.isShowModalWishlist = true;
        return;
      }

      this.isLoadingAddWishlist = true;
      try {
        const payload = {
          packageUid: this.selectedPackage.packageUid,
          providerUid: this.provider.uid,
        };
        const fetchAddWishlist = await this.MasterService.addWishlist(payload);
        if (fetchAddWishlist.status === 200) {
          this.selectedPackage.isWishlist = 1;
          this.isShowModalWishlist = true;
        }
      } catch (error) {
        console.log(error);
        this.$alert.show({
          status: 'error',
          title: 'Terjadi kesalahan',
          message: 'Silahkan coba beberapa saat lagi',
          duration: 4000,
        });
      }
      this.isLoadingAddWishlist = false;
    },
    async onClickShare() {
      this.isShowModalShare = true;
    },
    onToggleNavbarMenu(isOpen) {
      this.isOpenMenu = isOpen;
    },
    handleClick() {
      const isLogin = this.requireLogin(this);
      if (!isLogin) {
        this.$alert.show({
          status: 'error',
          duration: 4000,
          message: 'Harap login untuk memesan',
        });
        return;
      }
      if (this.isRekafin) {
        this.isRekafinCreateAccountModalOpen = true;
        return;
      }
      const isCapcut = this.providerSlug === 'capcut';
      if (isCapcut) {
        this.showModalCapcutSelectDevice = true;
        return;
      }

      const isHost = this.selectedPackage.host == 1;

      const userHostRequiresConfirmation =
        ['apple-music', 'apple-tv', 'spotify'].includes(this.providerSlug) &&
        isHost;

      const userRegulerRequiresConfirmation =
        ['spotify'].includes(this.providerSlug) && !isHost;

      if (userHostRequiresConfirmation || userRegulerRequiresConfirmation) {
        this.isShowModalTermsAndConditions = true;
      } else {
        this.onClickOrder();
      }
    },
    async setUserData() {
      const accesToken = this.$cookies.get('ATS');
      const refreshToken = this.$cookies.get('RTS');
      try {
        if (accesToken && refreshToken) {
          this.isLoading = true;
          const { CustomerService } = this;
          const fetchCustomer = await CustomerService.getCustomerByUid();
          if (fetchCustomer.data) {
            const customerData = fetchCustomer.data.data;
            localStorage.setItem('user_data', JSON.stringify(customerData));
            this.customerData = customerData;
          }
        }
      } catch (error) {
        console.log('error', error);
      } finally {
        if (accesToken && refreshToken) {
          // this.isLoading = false;
        }
      }
    },
    async onClickOrder() {
      this.setLoadingCreateOrder(true);

      if (this.customerData) {
        const isBlocked = this.customerData.isBlocked;

        if (isBlocked === 0) {
          this.isShowModalBlocked = false;
          const isDisney = this.providerSlug == 'disney-hotstar';
          const isRequireProfileEmail =
            this.providersRequireProfileInformation.includes(
              this.providerSlug
            ) && !isDisney;
          const isDisneyUserHost = isDisney && this.selectedPackage.host === 1;
          if (isRequireProfileEmail || isDisneyUserHost) {
            this.isShowPopupConfirmation = true;
            this.setLoadingCreateOrder(false);
          } else {
            this.fetchOrder();
          }
        } else {
          this.isShowModalBlocked = true;
          this.setLoadingCreateOrder(false);
        }
      }
    },
    async onClickOrderRekafin(payload) {
      this.setLoadingCreateOrder(true);
      if (this.customerData) {
        const isBlocked = this.customerData.isBlocked;

        if (isBlocked === 0) {
          this.isShowModalBlocked = false;
          this.fetchOrder(payload);
        } else {
          this.isRekafinCreateAccountModalOpen = false;
          this.isShowModalBlocked = true;
          this.setLoadingCreateOrder(false);
        }
      }
    },
    async fetchOrder(profile) {
      let payload = {
        packageVariantUid: this.selectedVariant.uid,
        ispreorder: this.selectedPackage.po === 1,
        userhost: this.selectedPackage.host === 1,
        isFlashSale: this.isFlashSaleAvailable ? 1 : 0,
      };
      if (profile) {
        payload = {
          ...payload,
          ...profile,
        };
      }
      // Remove existing payment countdown when processing a flash sale order
      // that uses a payment time limit.
      localStorage.removeItem('paymentCountdown');

      const response = await this.createOrder(payload);
      if (response?.isAlreadyBoughtFlashSale) {
        this.isAlreadyBoughtFlashSale = response.isAlreadyBoughtFlashSale;
      }
    },
    onSelectPackage(pkg) {
      if (pkg.packageName !== this.selectedPackage.packageName) {
        this.selectedPackage = pkg;

        if (this.providerSlug == 'apple-one') {
          const variants = this.selectedPackage.variants.filter(
            (variant) => variant.duration != 1
          );
          this.selectedPackage.variants = variants;
        }

        this.selectedVariant = this.selectedPackage.variants[0];
        if (this.selectedVariant) {
          this.packageVariantUid = this.selectedVariant.uid;
        }

        this.selectedMonth = this.selectedVariant.duration;

        const scheme = this.providerList.find((scheme) => {
          return scheme.desc === this.selectedVariant.notes;
        });
        this.priceScheme = scheme
          ? scheme
          : this.providerList.find(
              (scheme) => scheme.desc == this.selectedPackage.variants[0].notes
            );
      }
    },
    onSelectVariant(variant) {
      this.selectedVariant = variant;
      const scheme = this.providerList.find((scheme) => {
        return scheme.desc === this.selectedVariant.notes;
      });
      this.selectedMonth = variant.duration;
      this.priceScheme = scheme
        ? scheme
        : this.providerList.find(
            (scheme) => scheme.desc == this.selectedPackage.variants[0].notes
          );
    },
    async getProviderDetail() {
      try {
        this.isLoading = true;
        const { MasterService, paramProfiderDetail } = this;
        const fetchProviderDetail = await MasterService.getProviderDetail(
          paramProfiderDetail
        );
        if (fetchProviderDetail.data) {
          const { data } = fetchProviderDetail.data;
          this.provider = data;
          this.providerSlug = data.slug;
          this.packages = this.provider.packages.filter((pkg) => {
            return pkg.variants.some((variant) => variant.isDisplayed == 1);
          });
          if (['netflix', 'spotify'].includes(this.provider.slug)) {
            let newPackages = [];
            this.packages.forEach((pkg) => {
              const newPkg = {
                ...pkg,
                variants: pkg.variants.filter((variant) =>
                  variant.isHost === 1
                    ? variant.duration == 1
                    : variant.duration !== 1
                ),
              };
              newPackages.push(newPkg);
            });
            this.packages = newPackages;
          } else if (this.provider.slug === 'rekafin') {
            let newPackages = [];
            this.packages.forEach((pkg) => {
              const newPkg = {
                ...pkg,
                variants: pkg.variants.filter(
                  (variant) => variant.isActive === 1
                ),
              };
              newPackages.push(newPkg);
            });
            this.packages = newPackages;
          }

          // Check if a flash sale is available;
          // if available, trigger the flash sale handler
          // and verify the flash sale end time.
          const hasFlashSale = this.packages.some(
            (item) =>
              Array.isArray(item.variants) &&
              item.variants.some(
                (variant) =>
                  variant.flashSale && typeof variant.flashSale === 'object'
              )
          );

          if (hasFlashSale) {
            const getFlashSale = await this.fetchFlashSaleData();
            if (getFlashSale?.error === 404) {
              this.isFlashSaleEnded = true;
            }
          }

          const activePackage = this.packages.find((pkg) => pkg.active == 1);
          this.selectedPackage = activePackage
            ? activePackage
            : this.packages[0];

          if (this.selectedPackage) {
            if (this.providerSlug == 'apple-one') {
              const variants = this.selectedPackage.variants.filter(
                (variant) => variant.duration != 1
              );
              this.selectedPackage.variants = variants;
            }

            this.selectedVariant = this.selectedPackage.variants[0];

            if (this.selectedVariant) {
              this.packageVariantUid = this.selectedVariant.uid;
            }

            const scheme = this.providerList.find((scheme) => {
              return scheme.desc === this.selectedVariant.notes;
            });
            this.priceScheme = scheme
              ? scheme
              : this.providerList.find(
                  (scheme) => scheme.desc == this.selectedVariant.notes
                );
          }
        }
      } catch (error) {
        console.log(error);
      } finally {
        this.isLoading = false;
      }
    },
    logoSrc(slug) {
      return `/images/icons/${slug}.svg`;
    },
    hasFlashSaleQuota(variant) {
      const quotaLimit = variant.flashSale?.quotaLimit ?? 0;
      const quotaSold = variant.flashSale?.quotaSold ?? 0;

      return quotaLimit - quotaSold > 0;
    },
    currencyFormat,
  },
};
</script>

<style scoped>
.underlined {
  height: 2px;
  max-width: 0%;
  animation: drawBorder 0.2s ease forwards;
}

.shadowed {
  box-shadow: 2px 12px 15px 5px;
}

@keyframes drawBorder {
  from {
    max-width: 0%;
  }
  to {
    max-width: 100%;
  }
}
.variant-item-btn {
  position: relative;
  z-index: 2;
  overflow: hidden;
  padding: 2px;
}
.variant-item-btn .variant-active::after,
.variant-item-btn .variant-active::before {
  content: '';
  position: absolute;
  width: 450%;
  height: 450%;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 2;
}

.variant-item-btn .variant-active::before {
  background: conic-gradient(
    #ffe45a 0deg,
    #ffd03b 60deg,
    #ffb027 140deg,
    #f6902a 220deg,
    #e58a13 280deg,
    #ff9d1f 320deg,
    #ffe45a 360deg
  );
  z-index: -1;
  animation: rotate 1.5s infinite linear;
  border-radius: 100%;
}
.variant-item-btn .variant-active::after {
  background-color: #ffff;
  width: 50%;
  height: 50%;
  z-index: -1;
  border-radius: 6px;
}
@keyframes rotate {
  100% {
    transform: translate(-50%, -50%) rotate(-360deg);
  }
}
</style>
