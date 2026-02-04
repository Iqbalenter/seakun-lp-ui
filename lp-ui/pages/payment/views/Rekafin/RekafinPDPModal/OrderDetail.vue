<template>
  <div class="content-wrapper hide-scrollbar">
    <section>
      <div class="flex items-center gap-3">
        <img
          src="/images/payment/rekafin-overview/logo-rekafin.png"
          alt="rekafin"
          class="w-[22px] md:w-[25px] lg:w-[30px]"
        />
        <p
          class="text-sm md:text-base lg:text-lg xl:text-[24px] font-bold tracking-normal leading-[165%]"
        >
          Rekafin
        </p>
      </div>
      <template v-if="isLoading">
        <Shimmer
          width="100px"
          widthMd="120px"
          height="15px"
          heightMd="17px"
          widthLg="180px"
          heightLg="24px"
        />
      </template>
      <template v-else>
        <div
          v-html="variantPrice"
          class="mt-1 lg:mt-2 text-sm md:text-base lg:text-xl xl:text-2xl leading-[165%]"
        />
      </template>
    </section>
    <section class="mt-3 lg:mt-4">
      <p class="text-sm lg:text-base font-medium">Pilih Paket</p>
      <template v-if="isLoading">
        <div class="flex items-center gap-2 mt-2">
          <Shimmer
            v-for="item in 3"
            :key="item"
            width="85px"
            widthMd="120px"
            widthLg="180px"
            height="68px"
            heightMd="80px"
            heightLg="95px"
          />
        </div>
      </template>
      <template v-else>
        <div class="flex items-center gap-2 mt-2 cursor-pointer">
          <section
            v-for="(item, index) in packages"
            :key="index"
            :class="{
              'border border-primary':
                selectedPackage.packageUid === item.packageUid,
            }"
            class="package__card bg-cover bg-center w-full max-w-[85px] md:max-w-[120px] lg:max-w-[170px] xl:max-w-[200px] h-[68px] md:h-[80px] lg:h-[95px] xl:h-[120px] flex justify-center items-end pb-1 xl:pb-2 rounded"
            @click="onSelectPackage(item)"
          >
            <p
              class="text-xs md:text-sm lg:text-base font-extrabold text-[#66738F] font-nunito tracking-normal leading-[165%]"
            >
              {{ item.packageName }}
            </p>
          </section>
        </div>
      </template>
    </section>
    <section class="mt-5 lg:mt-4">
      <p class="text-sm lg:text-base font-medium">Pilih Durasi Berlangganan</p>
      <template v-if="isLoading">
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 xl:gap-4 mt-2">
          <Shimmer v-for="item in 4" :key="item" height="37px" />
        </div>
      </template>
      <template v-else>
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 xl:gap-4 mt-2">
          <div
            v-for="(variant, index) in selectedPackage.variants"
            :key="index"
          >
            <div
              @click="onSelectVariant(variant)"
              class="rounded-[6px] h-[37px] flex justify-center items-center gap-[4px] cursor-pointer border"
              :class="`${
                variant.uid == selectedVariant.uid
                  ? 'bg-[#DFF6F2] border-primary text-primary '
                  : ' bg-[#ffff]  border-white text-[#66738F]'
              }`"
            >
              <img
                :src="`/images/icons/atoms/${
                  variant.uid == selectedVariant.uid
                    ? 'radio-button-active'
                    : 'radio-button'
                }.svg`"
                alt="radio"
              />
              <p class="text-sm">{{ variant.duration }} Bulan</p>
            </div>
          </div>
        </div>
      </template>
    </section>
    <BenefitDesktop class="hidden lg:block" />
    <BenefitsMobile class="lg:hidden" />
  </div>
</template>

<script>
import { toRupiah } from '~/helpers/utils';
import BenefitsMobile from './BenefitsMobile.vue';
import BenefitDesktop from './BenefitDesktop.vue';
import Shimmer from '~/components/atoms/Shimmer.vue';
export default {
  components: {
    BenefitsMobile,
    BenefitDesktop,
    Shimmer,
  },
  props: {
    data: { type: Object, default: () => {} },
    isLoading: { type: Boolean, default: false },
  },
  data() {
    return {
      selectedPackage: {},
      selectedVariant: {},
      filteredPackages: [],
    };
  },
  computed: {
    packages() {
      return this.filteredPackages || [];
    },
    variantPrice() {
      const price = this.selectedVariant?.price;
      const duration = this.selectedVariant?.duration;
      if (price) {
        const durationText = duration === 1 ? '/bulan' : `/${duration}bulan`;
        return `<p class="font-bold text-primary">${this.toRupiah(
          price
        )}<span class="text-[#66738F] font-normal lg:text-base xl:text-lg">${durationText}</span></p>`;
      }
      return 0;
    },
  },
  watch: {
    data: {
      immediate: true,
      handler(newVal) {
        if (!newVal) return;

        const packages = newVal.packages || [];
        if (packages.length === 0) {
          this.filteredPackages = [];
          return;
        }

        const filterPackage = packages
          .filter((pkg) => pkg.active === 1)
          .map((pkg) => ({
            ...pkg,
            variants: pkg.variants.filter((v) => v.isActive === 1),
          }));

        this.filteredPackages = filterPackage;

        this.selectedPackage = filterPackage[0] || null;
        this.selectedVariant = filterPackage[0]?.variants[0] || null;

        this.updatePackage();
        this.updateVariant();
      },
    },
  },
  methods: {
    toRupiah,
    onSelectPackage(pkg) {
      if (this.selectedPackage.packageUid === pkg.packageUid) return;

      this.selectedPackage = pkg;
      this.selectedVariant = pkg?.variants[0];
      this.updatePackage();
      this.updateVariant();
    },
    onSelectVariant(variant) {
      this.selectedVariant = variant;
      this.updateVariant();
    },
    updatePackage() {
      this.$emit('updatePackage', this.selectedPackage);
    },
    updateVariant() {
      this.$emit('updateVariant', this.selectedVariant);
    },
  },
};
</script>
<style scoped>
.package__card {
  background-image: url('/images/payment/rekafin-overview/package-bg.png');
}
.font-nunito {
  font-family: 'Nunito Sans', sans-serif !important;
}

@media (min-width: 1023px) {
  .content-wrapper {
    height: calc(56vh - 100px);
    overflow: hidden;
    overflow-y: scroll;
  }
}
@media (min-width: 1280px) {
  .content-wrapper {
    height: calc(60vh - 85px);
    overflow: hidden;
    overflow-y: scroll;
  }
}
@media (min-width: 1536px) {
  .content-wrapper {
    height: calc(60vh - 50px);
    overflow: hidden;
    overflow-y: scroll;
  }
}
</style>
