<template>
  <div class="mt-7 w-full rounded-lg border border-[#E6E9F5]">
    <header class="bg-[#ECFFFB] rounded-t-lg border-[#ECFFFB] border p-4">
      <p class="text-base text-center font-semibold leading-[165%]">
        {{ selectedFeature.slug }}
      </p>
      <div class="flex items-center gap-2 justify-center tracking-[0%]">
        <div class="relative w-fit">
          <p class="text-[#536471] text-xs font-semibold">
            {{ toRupiah(selectedFeature.normalPrice) }}
          </p>
          <div
            class="absolute w-[55px] h-[2px] bg-[#FE3434] rounded top-[7px] rotate-[6deg]"
          />
        </div>
        <p>
          <span class="text-base font-bold">
            {{ toRupiah(selectedFeature.discountPrice) }}
          </span>
          <span class="text-sm">/bulan</span>
        </p>
      </div>
      <Button
        label="Mulai Berlangganan"
        variant="primary"
        class="py-2 w-full mt-4 !font-medium leading-5"
        @click="goToPDP"
      />
    </header>
    <div class="px-[14px] py-4 space-y-1">
      <section v-for="(item, idx) in selectedFeature.list" :key="idx">
        <div class="flex items-center gap-2">
          <img
            :src="`/images/rekafin/icons/${
              item.isAvailable ? 'checked' : 'close'
            }.svg`"
            :alt="item.name"
            class="w-[18px] h-[18px]"
          />
          <p
            class="text-xs leading-[165%] tracking-[0%]"
            :class="{ 'line-through text-[#2D2D2D99]': !item.isAvailable }"
          >
            {{ item.label }}
          </p>
        </div>
        <template v-if="item.value === 'category'">
          <Category :selectedType="selectedType" />
        </template>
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
