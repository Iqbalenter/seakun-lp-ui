<template>
  <div class="mt-10">
    <div
      class="w-full md:max-[650px] lg:max-w-[820px] xl:max-w-[910px] mx-auto"
    >
      <header class="flex">
        <div
          class="md:max-w-[400p] md:min-w-[400px] lg:max-w-[460px] lg:min-w-[460px] xl:max-w-[500px] xl:min-w-[500px] table__border !border-r-0 rounded-tl-[4px] h-[150px]"
        >
          <img
            src="/images/rekafin/plan/dashboard-new.webp"
            alt="dashboard"
            class="w-full h-full"
          />
        </div>
        <div
          class="w-full table__border rounded-tr-[4px] py-[22px] px-5 tracking-[0%] flex flex-col items-center h-[150px]"
        >
          <p
            class="leading-[100%] text-base lg:text-[18px] xl:text-[20px] font-semibold text-center"
          >
            Personal
          </p>
          <div
            class="flex items-center gap-1 lg:gap-2 justify-center tracking-[0%] mt-3"
          >
            <div class="relative w-fit">
              <p class="text-[#536471] text-sm lg:text-[15px] font-semibold">
                {{ toRupiah(selectedFeature.normalPrice) }}
              </p>
              <div
                class="absolute w-[65px] lg:w-[72px] h-[2px] bg-[#FE3434] rounded top-[10px] rotate-[6deg]"
              />
            </div>
            <p>
              <span class="text-[16px] lg:text-[18px] xl:text-[20px] font-bold">
                {{ toRupiah(selectedFeature.discountPrice) }}
              </span>
              <span class="text-base">/bulan</span>
            </p>
          </div>
          <Button
            label="Mulai Berlangganan"
            variant="primary"
            class="py-2 w-full mt-3 lg:mt-4 !font-medium leading-5 !rounded-[6px]"
            @click="goToPDP"
          />
        </div>
      </header>

      <section
        class="flex"
        v-for="(item, index) in selectedFeature.list"
        :key="index"
      >
        <div
          class="md:max-w-[400p] md:min-w-[400px] lg:max-w-[460px] lg:min-w-[460px] xl:max-w-[500px] xl:min-w-[500px] text-sm py-3 px-4 table__border !border-t-0 !border-r-0"
        >
          <p>
            {{ item.labelDesktop }}
          </p>
        </div>
        <div
          class="w-full text-sm py-3 px-4 table__border !border-t-0 text-center"
        >
          <template v-if="item.value === 'checked' || item.value === 'close'">
            <img
              :src="`/images/rekafin/icons/${item.value}.svg`"
              :alt="item.name"
              class="mx-auto w-6 h-6"
            />
          </template>
          <template v-else-if="item.value === 'category'">
            <Category :selectedType="selectedType" />
          </template>
          <template v-else>
            <p class="font-semibold">
              {{ item.value }}
            </p>
          </template>
        </div>
      </section>
    </div>
  </div>
</template>

<script>
import { toRupiah } from '~/helpers/utils';
import Button from '~/components/atoms/Button.vue';
import Category from './Category.vue';

export default {
  components: {
    Button,
    Category,
  },
  props: {
    features: {
      type: Array,
      default: () => {},
    },
    selectedType: {
      type: String,
      default: '',
    },
  },
  data() {
    return {
      selectedFeature: {},
    };
  },
  watch: {
    selectedType: {
      handler(val) {
        this.selectedFeature = this.features.find((item) => item.slug === val);
      },
      immediate: true,
    },
  },
  methods: {
    toRupiah,
    goToPDP() {
      this.$router.push('/provider?name=rekafin');
    },
  },
};
</script>
<style scoped>
.table__border {
  border: 1px solid #e6e9f5;
}
</style>
