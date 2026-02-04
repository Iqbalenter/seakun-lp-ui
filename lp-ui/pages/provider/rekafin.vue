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
      class="px-[20px] md:w-full md:container"
      :class="[
        duration === 6 || duration === 12
          ? 'pb-[180px] lg:pb-28'
          : 'pb-[120px] lg:pb-28',
        isWebview ? 'pt-5' : 'pt-20',
      ]"
    >
      <div class="flex items-center gap-2 text-sm" v-show="!isWebview">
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
            <div class="flex items-center gap-2 lg:gap-3">
              <div
                class="shrink-0 w-[22px] h-[22px] md:w-9 md:h-9 bg-[#CEF6FF] flex items-center justify-center rounded"
              >
                <img
                  class="h-[14px] md:h-[26px]"
                  :src="logoSrc(provider.slug)"
                  alt="provider logo"
                />
              </div>
              <p
                class="text-[18px] lg:text-[24px] font-bold whitespace-nowrap mt-0.5"
              >
                {{ provider.name }}
              </p>
              <img
                v-if="isDiscount"
                src="/images/campaign/landing-page/on-sale-pdp.webp"
                alt="on-sale"
                class="w-[100px] sm:w-[110px] lg:w-[142px]"
              />
            </div>
            <div
              role="button"
              @click="isShowPriceScheme = !isShowPriceScheme"
              class="flex items-center gap-1 lg:hidden"
            >
              <p class="text-[#66738F] text-[12px]">Detail Harga</p>
              <img
                :class="{ 'rotate-180': isShowPriceScheme }"
                src="/images/icons/atoms/chevron-gray.svg"
                alt="chevron"
              />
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
            class="mt-[12px] lg:mt-[16px] flex justify-between lg:justify-normal items-center lg:gap-2"
          >
            <div class="flex items-center gap-2">
              <DiscountLabel :amount="originalPrice" v-if="originalPrice" />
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
          </div>

          <div
            class="transition-all ease-in-out duration-200"
            :class="`${
              !isLoading && selectedPackage && isShowPriceScheme
                ? 'opacity-100 h-auto mt-[12px]'
                : 'max-h-0 opacity-0'
            }`"
          >
            <PriceDetail
              :selectedVariant="selectedVariant"
              :selectedPackage="selectedPackage"
            />
            <!-- <div class="rounded-[8px] p-[12px] border border-[#66738F80]/50">
              <PriceDetail
                :selectedVariant="selectedVariant"
                :selectedPackage="selectedPackage"
              />
            </div> -->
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
          <!-- menu variant for mobile -->

          <div v-if="!isLoading && selectedPackage" class="mt-4 relative">
            <h3 class="text-sm lg:text-base font-medium">Benefit</h3>
            <div class="mt-[12px] space-y-[8px] lg:space-y-[10px] relative">
              <div
                v-for="(benefit, id) in selectedVariant.benefits"
                :key="id"
                class="flex gap-[8px] lg:gap-[12px] items-start"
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
            <TableInformationRekafin :selectedPackage="selectedPackage" />
          </div>
        </div>

        <!-- right sidebar for desktop -->
        <div class="hidden lg:block mt-8 w-[352px]">
          <PriceDetail
            :selectedVariant="selectedVariant"
            :selectedPackage="selectedPackage"
          />

          <div v-if="!isLoading && selectedPackage" class="mt-3 relative">
            <BonusBanner :selectedVariant="selectedVariant" />
            <h3 class="font-medium mt-5">Pilih Durasi Berlangganan</h3>
            <div class="mt-[12px] grid grid-cols-2 gap-[16px] relative">
              <div
                v-for="(variant, id) in selectedPackage.variants"
                :key="id"
                class="relative"
              >
                <div
                  @click="onSelectVariant(variant)"
                  class="rounded-lg h-[37px] flex justify-center items-center gap-[4px]"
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

          <div
            v-if="!isLoading && selectedPackage"
            class="mt-[20px] mb-[24px] flex justify-between items-center"
          >
            <p class="font-medium">Total Biaya</p>
            <p class="text-primary font-bold">
              <span
                class="text-[#66738F] line-through font-normal text-sm"
                v-if="isDiscount"
              >
                {{
                  currencyFormat(
                    selectedVariant.price + selectedVariant.adminFee
                  )
                }}</span
              >
              {{ currencyFormat(selectedVariant.grandTotal) }}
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
      <BonusBanner :selectedVariant="selectedVariant" class="mt-1 mb-3" />
      <div class="px-[20px] md:w-full md:grid md:grid-cols-2 md:gap-3">
        <div
          v-if="!isLoading && selectedPackage"
          class="flex justify-between items-center mb-2 md:mb-0 md:block"
        >
          <p class="text-sm md:text-base font-medium">Total Biaya</p>
          <p class="text-sm md:text-[20px] md:mt-1 font-bold text-primary">
            <span
              class="text-[#66738F] line-through font-normal text-xs"
              v-if="isDiscount"
            >
              {{
                currencyFormat(selectedVariant.price + selectedVariant.adminFee)
              }}</span
            >
            {{ currencyFormat(selectedVariant.grandTotal) }}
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

    <ModalCreateAccountRekafin
      v-if="isRekafinCreateAccountModalOpen"
      :isShow="isRekafinCreateAccountModalOpen"
      @onClose="isRekafinCreateAccountModalOpen = false"
      @onSubmit="onClickOrder"
      :is-loading="isLoadingCreateOrder"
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
import ModalBlocked from './views/modal-blocked.vue';
import { providersRequireProfileInformation } from '~/constants/order';
import DarkTooltip from '~/components/atoms/DarkTooltip.vue';
import CustomerService from '~/services/CustomerServices';
import { getWebviewStatus } from '../../helpers/utils';
import { requireLogin } from '~/helpers/utils';
import TableInformation from './views/table-information.vue';
import TableInformationRekafin from './views/rekafin/table-information-rekafin.vue';
import DiscountLabel from './views/discount-label.vue';
import ModalCreateAccountRekafin from './views/rekafin/modal-create-account-rekafin.vue';
import PriceDetail from './views/rekafin/price-detail.vue';
import BonusBanner from './views/rekafin/bonus-banner.vue';
import moment from 'moment';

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
    ModalBlocked,
    TableInformation,
    TableInformationRekafin,
    DiscountLabel,
    ModalCreateAccountRekafin,
    PriceDetail,
    BonusBanner,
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
        slug: 'rekafin',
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
      isRekafinCreateAccountModalOpen: false,
    };
  },
  computed: {
    ...mapGetters({
      isLoadingCreateOrder: 'getLoadingCreateOrder',
    }),
    duration() {
      return this.selectedVariant?.duration || 0;
    },
    originalPrice() {
      const packageName = this.selectedPackage?.packageName || '';

      if (packageName === 'Family') {
        switch (this.duration) {
          case 1:
            return 61000;
          case 3:
            return 183000;
          case 6:
            return 366000;
          case 12:
            return 732000;
          default:
            return 0;
        }
      }
      if (packageName === 'Personal') {
        switch (this.duration) {
          case 1:
            return 45000;
          case 3:
            return 135000;
          case 6:
            return 270000;
          case 12:
            return 540000;
          default:
            return 0;
        }
      }

      switch (this.duration) {
        case 1:
          return 169000;
        case 3:
          return 507000;
        case 6:
          return 1014000;
        case 12:
          return 2028000;
        default:
          return 0;
      }
    },
    isDiscount() {
      return this.provider?.isDiscount === 1 || false;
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
    }),
    moment,
    requireLogin,
    async initData() {
      const { ats, rts, id } = this.$route.query;
      if (ats && rts) {
        await authorizeWebview(this, ats, rts);
      }
      const userUid = this.$cookies.get('uid');
      this.paramProfiderDetail.UserUid = userUid ? userUid : '';
      this.providerUid = id;
      this.paramProfiderDetail.uid = id;
      this.getProviderDetail();
      this.setUserData();
    },
    async onClickAddWishlist() {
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
      } else {
        this.isRekafinCreateAccountModalOpen = true;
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
    async onClickOrder(payload) {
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
    fetchOrder(profile) {
      let payload = {
        packageVariantUid: this.selectedVariant.uid,
        ispreorder: this.selectedPackage.po === 1,
        userhost: this.selectedPackage.host === 1,
      };
      if (profile) {
        payload = {
          ...payload,
          ...profile,
        };
      }

      this.createOrder(payload);
    },
    onSelectPackage(pkg) {
      if (pkg.packageName !== this.selectedPackage.packageName) {
        this.selectedPackage = pkg;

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
      this.isLoading = true;
      const { MasterService, paramProfiderDetail } = this;
      try {
        const fetchProviderDetail = await MasterService.getProviderDetail(
          paramProfiderDetail
        );
        if (fetchProviderDetail.data) {
          const { data } = fetchProviderDetail.data;
          this.provider = data;
          this.providerSlug = data.slug;
          // this.packages = this.provider.packages.filter((pkg) => {
          //   return pkg.variants.some((variant) => variant.isDisplayed == 1);
          // });
          this.packages = (this.provider.packages || [])
            .filter((pkg) =>
              pkg.variants?.some((variant) => variant.isActive === 1)
            )
            .map((pkg) => ({
              ...pkg,
              variants:
                pkg.variants?.filter((variant) => variant.isActive === 1) || [],
            }));

          const durationMap = { 7: 6, 14: 12 };

          this.packages = this.packages.map((pkg) => ({
            ...pkg,
            variants: (pkg.variants || []).map((variant) => {
              const raw = String(variant.duration || '');
              const num = parseInt(raw.replace(/\D/g, ''), 10);
              const newDuration =
                durationMap[num] ?? (isNaN(num) ? variant.duration : num);
              return { ...variant, duration: newDuration };
            }),
          }));

          if (this.packages.length === 2) {
            this.packages = [this.packages[1], this.packages[0]];
          }

          const activePackage = this.packages.find((pkg) => pkg.active == 1);
          this.selectedPackage = activePackage
            ? activePackage
            : this.packages[0];

          if (this.selectedPackage) {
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
      }
      this.isLoading = false;
    },
    logoSrc(slug) {
      return `/images/icons/${slug}.png`;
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
</style>
