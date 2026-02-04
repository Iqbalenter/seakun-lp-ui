<template>
  <div
    class="bg-[#DCFAFF] border border-[#9EF1FF] p-4 rounded-[10px] mt-6"
    ref="rekafinOverview"
  >
    <Header :showMore="showMore" @onClickChevron="toggleChevron" />
    <Intro />
    <div
      v-if="!showMore"
      class="text-[#0C8FDD] flex items-center justify-center gap-1 text-sm mt-3 lg:mt-1 cursor-pointer"
      @click="toggleChevron"
    >
      <p>Selengkapnya</p>
      <Chevron color="#0C8FDD" size="14" />
    </div>
    <div
      :class="[showMore ? 'h-fit py-0.5' : 'h-0']"
      class="overflow-hidden transition-all ease-out duration-300"
    >
      <BenefitAndDescription />
    </div>
    <Button
      @click="$emit('addRekafinOrder')"
      :disabled="disabledOrderBtn"
      addClass="w-full mt-6 !border-[1px] lg:!border-[2px] border-primary text-primary text-base py-[10px] leading-[165%] !font-bold bg-white order-btn-style"
      >Tambah Pesanan</Button
    >
  </div>
</template>

<script>
import Header from './Header.vue';
import Intro from './Intro.vue';
import BenefitAndDescription from './BenefitAndDescription.vue';
import Button from '~/components/atoms/Button.vue';
import Chevron from '~/components/icons/Chevron.vue';
export default {
  components: {
    Header,
    Intro,
    BenefitAndDescription,
    Button,
    Chevron,
  },
  props: {
    disabledOrderBtn: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      showMore: false,
    };
  },
  methods: {
    toggleChevron() {
      this.showMore = !this.showMore;
    },
  },
};
</script>
<style scoped>
.order-btn-style:disabled {
  background-color: white !important;
  color: #08a081 !important;
}

@media (min-width: 1024px) {
  .order-btn-style:disabled {
    background-color: white !important;
    color: #08a081 !important;
    border: 2px solid #08a081 !important;
  }
  .order-btn-style:hover:disabled {
    border: 2px solid #08a081 !important;
    background-color: #ffff !important;
    color: #08a081 !important;
  }
}
</style>
