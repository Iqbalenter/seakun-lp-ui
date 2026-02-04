<template>
  <div class="relative">
    <div
      class="container flex tn:flex-wrap md:flex-nowrap md:justify-between md:space-x-3 items-center w-full tn:mt-4 md:mt-2"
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
            @hideDropDown="isShowProductTypeList = false"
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
            @hideDropDown="isShowCategoryList = false"
          />
        </div>
      </div>
    </div>
    <FlashSaleSection />

    <div class="tn:mt-6 relative z-10 container">
      <div v-if="!dataProviderListActive.loading && !isLoading">
        <div
          v-if="
            dataProviderListActive.list &&
            dataProviderListActive.list.length > 0
          "
          class="tn:grid tn:grid-cols-2 md:flex md:flex-wrap md:justify-center tn:!items-stretch tn:gap-3 md:gap-4"
        >
          <div class="" v-for="(product, id) in digitalProductList" :key="id">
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
    <ModalPriceScheme
      :show-modal="showModalScheme"
      :data-scheme="dataDetailProvider"
      @closeModal="showModalScheme = false"
      @toSchemePage="toSchemePage"
    />
  </div>
</template>

<script>
import ProductCard from '~/components/mollecules/ProductCard';
import ProviderCard from '~/components/mollecules/ProviderCard';
import CardShimmerVertical from '~/components/mollecules/CardShimmerVertical';
import ProviderCardShimmer from '~/components/mollecules/ProviderCardShimmer';
import ProposeCard from '~/components/mollecules/ProposeCard';
import ModalPriceScheme from '~/components/mollecules/ModalPriceScheme';
import { providerList } from '~/constants/price-scheme';
import { mapGetters, mapActions } from 'vuex';
import InputSearch from '~/components/atoms/InputSearch';
import SelectOption from './SelectOption.vue';
import FlashSaleSection from '~/components/organisms/ProductSection/views/FlashSale.vue';

export default {
  components: {
    ProductCard,
    ProviderCard,
    ProviderCardShimmer,
    CardShimmerVertical,
    ProposeCard,
    ModalPriceScheme,
    InputSearch,
    SelectOption,
    FlashSaleSection,
  },
  props: {
    isLoading: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      showModalScheme: false,
      providerList,
      darkMode: false,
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
    digitalProductList() {
      return this.dataProviderListActive.list.filter((product) => {
        return product.slug !== 'zap' && product.slug !== 'tiktok-music';
      });
    },
  },
  mounted() {
    this.initialize();
  },
  methods: {
    ...mapActions({
      setSelectedProvider: 'setSelectedProvider',
      setDataCardVariant: 'setDataCardVariant',
      applyFilterProvider: 'applyFilterProvider',
      fetchProviderCategory: 'fetchProviderCategory',
      setProvidersActive: 'setProvidersActive',
      setFilterProvider: 'setFilterProvider',
      fetchProvider: 'fetchProvider',
    }),
    initialize() {
      this.fetchProvider();
      this.fetchProviderCategory();
      localStorage.setItem('isWebView', true);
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
    onSearchProvider(keyword) {
      const filter = {
        ...this.filterProvider,
        keyword,
        category: '',
        type: 0,
      };
      this.applyFilterProvider(filter);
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
    onClickProvider(provider) {
      this.$router.push(`/provider?name=${provider.slug}&id=${provider.uid}`);
    },
    showPriceScheme(param1, param2) {
      this.showModalScheme = true;
      this.dataDetailProvider = {
        list: this.providerList,
        slug: param1,
        name: param2,
      };
    },
    setLocalStorage() {
      localStorage.setItem('isWebview', true);
    },
    toSchemePage() {
      this.$router.push('/info/scheme-of-price');
    },
  },
};
</script>
