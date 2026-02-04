<template>
  <div class="bg-white">
    <NavbarBlank />
    <ListOfAllDonors />
  </div>
</template>

<script>
import NavbarBlank from '~/components/mollecules/NavbarBlank.vue';
import ListOfAllDonors from '~/components/donation/netflix/ListOfAllDonors.vue';
export default {
  components: {
    NavbarBlank,
    ListOfAllDonors,
  },
};
</script>
