<template>
  <div class="container mt-10 lg:mt-12">
    <div>
      <p
        class="font-semibold text-base md:text-lg lg:text-2xl leading-5 md:leading-6 lg:leading-7"
      >
        Beri Dukungan Untuk Seakun
      </p>
      <p class="mt-1 md:mt-2 text-xs md:text-sm lg:text-base leading-6">
        Dukungan kamu sangat berarti untuk Kami.
      </p>
    </div>
    <div class="mt-4 md:mt-5 lg:mt-6">
      <section
        v-if="isFetchingProduct"
        class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4"
      >
        <ShimmerCard
          v-for="(item, index) in 6"
          :key="index"
          :class="hideCard(index)"
        />
      </section>
      <section v-else>
        <div
          v-if="productList.length > 0"
          class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4"
        >
          <ProductCard
            v-for="(item, index) in productList"
            :key="index"
            :data="item"
            :class="hideCard(index)"
          />
        </div>
        <div
          v-else
          class="text-center font-semibold text-sm md:text-base xl:text-lg"
        >
          Product Not Found
        </div>
      </section>
    </div>
    <div
      class="mt-5 md:mt-6 lg:mt-8 text-center text-sm lg:text-base font-medium text-primary cursor-pointer"
      @click="$router.push('/merchandise')"
    >
      Show More
    </div>
  </div>
</template>

<script>
import MerchandiseServices from '../../../services/MerchandiseServices';
import ProductCard from './ProductCard.vue';
import ShimmerCard from './ShimmerCard.vue';
export default {
  components: {
    ProductCard,
    ShimmerCard,
  },
  data() {
    return {
      MerchandiseServices,
      isFetchingProduct: true,
      productList: [],
      params: {
        page: 1,
        limit: 6,
      },
    };
  },
  mounted() {
    this.MerchandiseServices = new MerchandiseServices(this);
    this.getProducts();
  },
  methods: {
    async getProducts() {
      try {
        this.isFetchingProduct = true;
        const { MerchandiseServices, params } = this;
        const getRes = await MerchandiseServices.getMerchandise(params);
        console.log('getRes', getRes);
        const { data } = getRes.data;
        if (data) {
          this.productList = data;
        }
      } catch (error) {
        console.log({ error });
      } finally {
        this.isFetchingProduct = false;
      }
    },
    hideCard(idx) {
      if (idx > 4) {
        return 'lg:hidden';
      }
    },
  },
};
</script>
