<template>
  <div>
    <div id="provider" class="relative pb-8 md:pb-10 lg:pb-[50px] xl:pb-[60px]">
      <img
        v-if="
          !dataProviderListActive.loading &&
          screenWidth !== 0 &&
          screenWidth >= 1024
        "
        src="/images/background/product/shape.webp"
        alt="shape"
        class="absolute hidden lg:block left-0 lg:h-[1000px] xl:h-[1500px] 2xl:h-[1700px] top-[310px] object-contain opacity-20"
      />

      <div class="pt-8 md:pt-10 lg:pt-16 xl:pt-20 relative z-20">
        <section class="container">
          <div id="product-digital" class="flex justify-between items-center">
            <h1 class="text-title md:mb-4 lg:mb-4" :class="titleStyle">
              Berlangganan Produk Digital
            </h1>
          </div>

          <div
            class="flex tn:flex-wrap md:flex-nowrap md:justify-between md:space-x-3 items-center w-full tn:mt-4 md:mt-2"
          >
            <div class="tn:w-full lg:w-[400px] relative z-30">
              <InputSearch
                placeholder="Cari produk"
                :data-list="providerSearchList"
                :disabled="dataProviderListActive.loading"
                @onEnter="onSearchProvider"
                @onEraseInput="onEraseInput"
                inputClass="!border-[#A0A3BD] bg-[#fff]"
              />
            </div>
            <div
              class="flex items-center space-x-3 tn:w-full md:w-auto tn:mt-3 md:mt-0 relative z-20"
            >
              <div class="tn:w-full md:w-[200px]">
                <SelectOption
                  :btn-text="productTypeButton"
                  :is-show="isShowProductTypeList"
                  :disabled="dataCategory.loading"
                  :data-list="productTypeList"
                  @click="isShowProductTypeList = !isShowProductTypeList"
                  @onClikcItem="onClickProductType"
                  @hideDropDown="hideDropDownProductType"
                />
              </div>
              <div class="tn:w-full md:w-[200px]">
                <SelectOption
                  :btn-text="categoryButton"
                  :is-show="isShowCategoryList"
                  :disabled="dataCategory.loading"
                  :data-list="providerCategoryList"
                  @click="isShowCategoryList = !isShowCategoryList"
                  @onClikcItem="onClickCategory"
                  @hideDropDown="hideDropDownCategory"
                />
              </div>
            </div>
          </div>
        </section>

        <FlashSale />

        <div class="tn:mt-6 relative z-10 container">
          <div v-if="!dataProviderListActive.loading">
            <div
              v-if="
                dataProviderListActive.list &&
                dataProviderListActive.list.length > 0
              "
              class="tn:grid tn:grid-cols-2 md:flex md:flex-wrap md:justify-center tn:!items-stretch tn:gap-3 md:gap-4"
            >
              <div
                class=""
                v-for="(product, id) in filterDataProviderList(
                  dataProviderListActive.list
                )"
                :key="id"
              >
                <ProviderCard
                  v-if="product.slug != 'zap'"
                  :data-provider="product"
                  class="tn:w-full tn:h-full"
                  @showPriceScheme="showPriceScheme"
                  @on-click-product="onClickProvider"
                />
              </div>
            </div>

            <div
              class="tn:text-lg xl:text-xl flex justify-center items-center font-bold text-gray-400 tn:h-32 xl:h-44 border tn:rounded-lg bg-gray-100"
              v-else
            >
              Produk tidak ditemukan
            </div>
          </div>

          <div
            v-else
            class="tn:grid tn:grid-cols-2 md:flex md:flex-wrap md:justify-center tn:!items-stretch tn:gap-3 md:gap-4"
          >
            <ProviderCardShimmer />
            <ProviderCardShimmer />
            <ProviderCardShimmer />
            <ProviderCardShimmer />
            <ProviderCardShimmer />
            <ProviderCardShimmer />
            <ProviderCardShimmer />
            <ProviderCardShimmer />
          </div>
        </div>

        <img
          v-if="
            !dataProviderListActive.loading &&
            screenWidth !== 0 &&
            screenWidth < 1440
          "
          src="/images/background/product/shape-right-mobile.webp"
          alt="shape"
          class="absolute right-0 bottom-[10%] h-[1056px] xl:hidden object-contain opacity-20"
        />
      </div>
      <ModalPackages
        :is-show="isShowModalPackages"
        :provider="choosedProvider"
        @onClose="onCloseModalPackages"
        :slug="choosedSlugProvider"
        @choosePacket="choosePacket"
      />

      <ModalPriceScheme
        :show-modal="showModalScheme"
        :data-scheme="dataDetailProvider"
        @closeModal="closeModalScheme"
        @toSchemePage="toSchemePage"
      />
    </div>
  </div>
</template>

<script>
import ProductCard from '~/components/mollecules/ProductCard';
import ProviderCard from '~/components/mollecules/ProviderCard';
import CardShimmerVertical from '~/components/mollecules/CardShimmerVertical';
import ProviderCardShimmer from '~/components/mollecules/ProviderCardShimmer';
import ProposeCard from '~/components/mollecules/ProposeCard';
import ModalPriceScheme from '~/components/mollecules/ModalPriceScheme';
import { providerList } from '../../../constants/price-scheme';
import ModalPackages from './views/ModalPackages.vue';
import SetitipBanner from './views/SetitipBanner.vue';
import { mapGetters, mapActions } from 'vuex';
import InputSearch from '~/components/atoms/InputSearch';
import SelectOption from './views/SelectOption.vue';
import SeGlowUpServiceSection from '~/components/organisms/SeGlowUp/ServiceSection';
import { getDarkMode } from '~/helpers/utils';
import FlashSale from './views/FlashSale.vue';

export default {
  components: {
    ProductCard,
    ProviderCard,
    ProviderCardShimmer,
    CardShimmerVertical,
    ProposeCard,
    ModalPriceScheme,
    FlashSale,
    ModalPackages,
    SetitipBanner,
    InputSearch,
    SelectOption,
    SeGlowUpServiceSection,
  },
  data() {
    return {
      showModalScheme: false,
      providerList,
      darkMode: false,
      screenWidth: 0,
      dataDetailProvider: {
        list: {},
        slug: '',
        name: '',
      },
      dataProductOnDemand: [
        {
          name: 'Semabar',
          slug: 'semabar',
          isActive: true,
          desc: '(Main Bareng)',
        },
        {
          name: 'SeGlowUp',
          slug: 'seglowup',
          isActive: true,
          desc: '(GlowUp Bareng)',
        },
        {
          name: 'Sekurban',
          slug: 'sekurban',
          isActive: true,
          desc: '(Kurban Bareng)',
        },
        {
          name: 'Sekeranjang',
          slug: 'sekeranjang',
          isActive: true,
          desc: '(Belanja Bareng)',
        },
        {
          name: 'Sefitnes',
          slug: 'sefitnes',
          isActive: false,
          desc: '(Fitnes Bareng)',
        },
        {
          name: 'Seatap',
          slug: 'seatap',
          isActive: false,
          desc: '(Tinggal Bareng)',
        },
        {
          name: 'Sekelas',
          slug: 'sekelas',
          isActive: false,
          desc: '(Kelas Bareng)',
        },
        {
          name: 'Sekatering',
          slug: 'sekatering',
          isActive: false,
          desc: '(Katering Bareng)',
        },
        {
          name: 'Sekantor',
          slug: 'sekantor',
          isActive: false,
          desc: '(Kantor Bareng)',
        },
        {
          name: 'Sejalan',
          slug: 'sejalan',
          isActive: false,
          desc: '(Jalan Bareng)',
        },
        {
          name: 'Seumrah',
          slug: 'seumrah',
          isActive: false,
          desc: '(Umrah Bareng)',
        },
        {
          name: 'Setrip',
          slug: 'setrip',
          isActive: false,
          desc: '(Trip Bareng)',
        },
      ],
      dataProposeProvider: {
        name: 'Layanan belum terdaftar?',
        preview: '',
        img: '/images/product/propose-new.webp',
      },
      isShowModalPackages: false,
      choosedProvider: {},
      choosedSlugProvider: '',
      isShowCategoryList: false,
      isShowProductTypeList: false,
      categoryButton: 'Kategori produk',
      productTypeButton: 'Tipe produk',
      productTypeList: [
        {
          text: 'All',
          value: 0,
        },
        {
          text: 'Ready',
          value: 1,
        },
        {
          text: 'Pre-order',
          value: 2,
        },
      ],
    };
  },
  computed: {
    ...mapGetters({
      filterProvider: 'getFilterProviderActive',
      dataProviderListActive: 'getProvidersActive',
      dataProviderListAll: 'getProviders',
      dataCardVariant: 'getDataCardVariant',
      dataCategory: 'getProviderCategory',
    }),
    titleStyle() {
      if (this.isDarkMode) {
        return 'text-main';
      }
      return 'text-main';
    },
    providerSearchList() {
      const dataList = this.dataProviderListAll.list.map((provider) => {
        return {
          text: provider.name,
          value: provider.name,
        };
      });
      return dataList;
    },
    providerCategoryList() {
      const allCategory = {
        text: 'All',
        value: '',
      };
      const categories = this.dataCategory.list.map((category) => {
        return {
          text: category.name,
          value: category.code,
        };
      });
      categories.unshift(allCategory);
      return categories;
    },
  },
  mounted() {
    this.fetchProviderCategory();
    this.isDarkMode = this.getDarkMode();
    this.screenWidth = this.$screenSize.getScreenWidth();

    this.removeResizeListener = this.$screenSize.onScreenWidthChange(
      (width) => {
        this.screenWidth = width;
      }
    );
  },
  beforeDestroy() {
    if (this.removeResizeListener) {
      this.removeResizeListener();
    }
  },
  methods: {
    ...mapActions({
      setSelectedProvider: 'setSelectedProvider',
      setDataCardVariant: 'setDataCardVariant',
      applyFilterProvider: 'applyFilterProvider',
      fetchProviderCategory: 'fetchProviderCategory',
      setProvidersActive: 'setProvidersActive',
      setFilterProvider: 'setFilterProvider',
    }),
    getDarkMode,
    filterDataProviderList() {
      // Your filtering logic goes here
      // For example, filtering based on a condition
      return this.dataProviderListActive.list.filter((product) => {
        // Replace the condition with your actual filtering logic

        return (
          product.slug !== 'zap' &&
          product.slug !== 'tiktok-music' &&
          product.slug !== 'sekurban'
        );
      });
    },
    onSearchProvider(keyword) {
      const filter = {
        ...this.filterProvider,
        keyword,
        category: '',
        type: 0,
      };
      this.applyFilterProvider(filter);
    },
    onClickCategory(category) {
      const filter = {
        ...this.filterProvider,
        category: category.value,
        type: 0,
      };
      this.applyFilterProvider(filter);
      this.categoryButton = category.text;
      this.productTypeButton = 'Tipe produk';
      this.isShowCategoryList = false;
    },
    onClickProductType(type) {
      const filter = {
        ...this.filterProvider,
        type: type.value,
      };
      this.applyFilterProvider(filter);
      this.productTypeButton = type.text;
      this.isShowProductTypeList = false;
    },
    onEraseInput() {
      this.categoryButton = 'Kategori produk';
      this.productTypeButton = 'Tipe produk';
      const filter = {
        ...this.filterProvider,
        keyword: '',
        category: '',
        type: 0,
      };
      this.setFilterProvider(filter);
      const providers = this.dataProviderListAll.list.slice();
      this.setProvidersActive(providers);
    },
    hideDropDownCategory() {
      this.isShowCategoryList = false;
    },
    hideDropDownProductType() {
      this.isShowProductTypeList = false;
    },
    showPriceScheme(param1, param2) {
      this.showModalScheme = true;
      this.dataDetailProvider = {
        list: this.providerList,
        slug: param1,
        name: param2,
      };
    },
    closeModalScheme() {
      this.showModalScheme = false;
    },
    onCloseModalPackages() {
      this.isShowModalPackages = false;
    },
    onClickProvider(provider) {
      this.$router.push(`/provider?name=${provider.slug}&id=${provider.uid}`);
    },
    onClickProductDigital(product) {
      this.setSelectedProvider(product);
      this.isShowModalPackages = true;
      this.choosedProvider = product;
      this.choosedSlugProvider = product.slug;
    },
    onClickProductOnDemand(product) {
      this.$router.push(`/${product.slug}`);
    },
    choosePacket(packet) {
      const data = {
        ...this.dataCardVariant,
        isPo: packet.isPo,
        isHost: packet.isHost,
      };
      this.setDataCardVariant(data);

      this.$router.push(
        `/order?provider=${this.choosedSlugProvider}&variant_id=${packet.uid}&package_id=${packet.packageUid}`
      );
    },
    toSchemePage() {
      this.$router.push('/info/scheme-of-price');
    },
  },
};
</script>

<style scoped></style>
