<template>
  <div class="mt-5 mb-5 lg:mt-10">
    <ProductList :isLoading="isLoading" />
  </div>
</template>

<script>
import ProductList from '~/components/digital-products/ProductList.vue';
import { authorizeWebview } from '~/helpers/httpRequest';
export default {
  components: {
    ProductList,
  },
  data() {
    return {
      isLoading: false,
    };
  },
  mounted() {
    this.validateToken();
  },
  methods: {
    async validateToken() {
      try {
        this.isLoading = true;
        const { ats, rts } = this.$route.query;
        if (ats && rts) {
          const authRes = await authorizeWebview(this, ats, rts);
          if (authRes.status == 200) {
            const { data } = authRes.data;
            localStorage.setItem('user_data', JSON.stringify(data));
          }
        }
      } catch (error) {
        console.log({ error });
      } finally {
        this.isLoading = false;
      }
    },
  },
};
</script>
