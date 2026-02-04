<template>
  <div class="grid grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
    <div
      v-for="(item, id) in items"
      :key="id"
      @click="onClickCard(item.nominal)"
      class="text-main/80 w-full border bg-[#FAFBFB] p-3 text-center rounded-lg text-xs sm:text-sm lg:text-base cursor-pointer font-semibold"
      :class="
        nominalInput == item.nominal ? 'border-primary' : 'border-[#E1EDEA]'
      "
    >
      <p>{{ item.text }}</p>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    nominalInput: {
      type: Number,
      default: 0,
    },
  },
  data() {
    return {
      items: [
        {
          text: 'Rp25.000',
          nominal: 25000,
        },
        {
          text: 'Rp50.000',
          nominal: 50000,
        },
        {
          text: 'Rp100.000',
          nominal: 100000,
        },

        {
          text: 'Rp200.000',
          nominal: 200000,
        },
        {
          text: 'Rp500.000',
          nominal: 500000,
        },
        {
          text: 'Rp1.000.000',
          nominal: 1000000,
        },
        {
          text: 'Rp2.000.000',
          nominal: 2000000,
        },
      ],
    };
  },
  methods: {
    onClickCard(val) {
      this.$emit('onClick', val);
    },
  },
};
</script>

<style scoped></style>
