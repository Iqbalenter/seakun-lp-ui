<template>
  <div class="bg-[#ffff] pt-11 sm:pt-8 md:pt-10 pb-8 md:pb-10 lg:pb-16">
    <div class="container">
      <header id="product-ondemand" class="lg:pt-[64px] relative">
        <h1 class="text-title !text-main">Layanan Non Digital</h1>
        <p
          class="text-base lg:text-lg font-light mt-1 hidden sm:block !text-main"
        >
          Beragam layanan non digital untuk pengguna setia Seakun.
        </p>
      </header>
      <div class="mt-8 lg:mt-10">
        <div
          v-if="!dataProviderListActive.loading"
          class="w-full h-full grid 2xl:grid-cols-7 lg:grid-cols-6 sm:grid-cols-4 md:grid-cols-5 grid-cols-3 gap-x-3 gap-y-4 md:gap-6 lg:gap-8 justify-items-center-center place-items-stretch items-stretch relative z-10"
        >
          <div class="" v-for="(product, id) in dataProductOnDemand" :key="id">
            <ProductCard
              :product="product"
              class="md:w-full md:h-full"
              @on-click-product="onClickProductOnDemand"
            />
          </div>
          <div class="">
            <ProposeCard
              :propose="dataProposeProvider"
              class="md:w-full h-full"
            />
          </div>
        </div>
        <div
          v-else
          class="grid tn:gap-3 md:gap-4 tn:grid-cols-3 md:grid-cols-4"
        >
          <CardShimmerVertical />
          <CardShimmerVertical />
          <CardShimmerVertical />
          <CardShimmerVertical />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import CardShimmerVertical from '~/components/mollecules/CardShimmerVertical';
import ProposeCard from '~/components/mollecules/ProposeCard';
import ProductCard from '~/components/mollecules/ProductCard';
import { mapGetters } from 'vuex';
export default {
  components: {
    CardShimmerVertical,
    ProposeCard,
    ProductCard,
  },
  data() {
    return {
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
    };
  },
  computed: {
    ...mapGetters({
      dataProviderListActive: 'getProvidersActive',
    }),
  },
  methods: {
    onClickProductOnDemand(product) {
      this.$router.push(`/${product.slug}`);
    },
  },
};
</script>
