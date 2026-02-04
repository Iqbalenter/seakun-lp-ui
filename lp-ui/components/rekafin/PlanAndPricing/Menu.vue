<template>
  <div class="mt-6 md:mt-8 lg:mt-9 w-fit mx-auto">
    <div
      class="flex gap-3 py-[9px] px-3 justify-center border border-primary rounded-md w-fit"
    >
      <section
        v-for="(item, index) in planType"
        :key="index"
        class="min-w-[70px] md:min-w-[80px] h-10 px-3 flex items-center justify-center border border-white rounded-md cursor-pointer transition-all ease-in-out duration-200"
        :class="{
          'bg-[#08A08133]  border-[#08A08166]  font-bold':
            selectedType === item.name,
        }"
        @click="$emit('onSelectType', item.name)"
      >
        <p class="text-xs md:text-sm">{{ item.name }}</p>
      </section>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    planType: {
      type: Array,
      default: () => [],
    },
    selectedType: {
      type: String,
      default: '',
    },
  },
};
</script>
