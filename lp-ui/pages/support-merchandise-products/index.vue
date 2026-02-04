<template>
  <div class="pb-20">
    <NavbarBlank />
    <Hero />
    <SeakunLoyaltyMessage />
    <Warning />
    <ProductList />
  </div>
</template>

<script>
import NavbarBlank from '~/components/mollecules/NavbarBlank';
import Hero from '~/components/merchandise/support/Hero';
import SeakunLoyaltyMessage from '../../components/merchandise/support/SeakunLoyaltyMessage.vue';
import Warning from '../../components/merchandise/support/Warning.vue';
import ProductList from '../../components/merchandise/support/ProductList.vue';
export default {
  components: {
    NavbarBlank,
    Hero,
    SeakunLoyaltyMessage,
    Warning,
    ProductList,
  },
};
</script>
