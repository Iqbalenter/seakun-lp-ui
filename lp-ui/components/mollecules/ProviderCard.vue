<template>
  <div
    class="tn:w-full md:w-[268px] !rounded-[8px] tn:p-2 md:p-[14px] provider-card relative z-0"
    :class="cardStyle"
  >
    <!-- <img
      v-if="dataProvider.hasFlashSale"
      src="/images/campaign/landing-page/on-sale.webp"
      alt="on-sale"
      class="absolute top-[10px] lg:top-[17px] right-[10px] lg:right-2 w-11 sm:w-16 lg:w-[77px]"
    /> -->
    <div
      v-if="checkIsNewProduct(dataProvider.createdAt)"
      class="absolute top-0 tn:left-2 md:left-[10px] z-10 bg-[#FDCD22] tn:!font-bold tn:text-[10px] md:text-base tn:px-[8px] md:px-[16px] tn:py-[2px] md:py-[4px] tn:rounded-b-[2px] md:rounded-b-[8px]"
    >
      Baru
    </div>
    <div class="tn:pt-2 md:pt-4 flex justify-center items-center">
      <div class="cloud"></div>
    </div>
    <div
      class="flex tn:my-2 md:mb-0 tn:gap-2 items-center tn:h-[30px] md:h-[60px]"
    >
      <div
        class="tn:w-[30px] tn:h-[30px] md:w-[60px] md:h-[60px] flex justify-center items-center tn:rounded-md"
      >
        <img
          :class="[
            dataProvider.slug === 'rekafin'
              ? 'w-5 md:w-6'
              : 'tn:w-full md:w-3/4',
          ]"
          :src="`/images/icons/${dataProvider.slug}.svg`"
          alt="provider icon"
        />
      </div>
      <p
        class="text-left max-w-[70%] !text-sm lg:!text-base !font-semibold !leading-5"
        :class="[isDarkTheme ? 'text-white' : 'text-main']"
      >
        {{ dataProvider.name }}
      </p>
    </div>

    <div
      :class="[isDarkTheme ? 'bg-[#1E3665]' : 'bg-[#F6F6F6]']"
      class="h-[1px] w-full"
    />

    <div
      class="tn:my-2 tn:min-h-[80px] md:min-h-[92px] space-y-[2px] md:space-y-1 lg:space-y-2 mt-2"
    >
      <div v-for="(variant, id) in dataProvider.variants" :key="id">
        <div
          class="text-[11px] md:text-[14px] flex justify-between items-center"
        >
          <div>
            <p
              class="text-[11px] md:text-sm !font-light leading-[21px] -mb-1 md:mb-0"
              :class="[isDarkTheme ? 'text-white' : 'text-main']"
            >
              {{ variant.packageName }}
            </p>

            <p
              v-if="variant.duration === 12"
              class="leading-[21px] font__nunito"
            >
              <span
                class="!font-bold"
                :class="[isDarkTheme ? '!text-white' : '!text-main']"
              >
                {{ formatMoneyRupiah(variant.grandTotal) }}
              </span>
              <span
                :class="[isDarkTheme ? 'text-white' : 'text-[#66738F]']"
                class="md:hidden"
                >/thn</span
              ><span
                :class="[isDarkTheme ? 'text-white' : 'text-[#66738F]']"
                class="tn:hidden md:inline-block"
                >/tahun</span
              >
            </p>
            <p
              v-else-if="variant.duration > 1"
              class="leading-[21px] font__nunito"
            >
              <span
                class="!font-bold"
                :class="[isDarkTheme ? 'text-white' : 'text-main']"
              >
                {{ formatMoneyRupiah(variant.grandTotal) }}
              </span>
              <span
                :class="[isDarkTheme ? 'text-white' : 'text-[#66738F]']"
                class="md:hidden"
                >/{{ variant.duration }} bln</span
              ><span
                :class="[isDarkTheme ? 'text-white' : 'text-[#66738F]']"
                class="tn:hidden md:inline-block"
                >/{{ variant.duration }} bulan</span
              >
            </p>

            <p v-else class="leading-[21px] font__nunito">
              <span
                class="!font-bold"
                :class="[isDarkTheme ? '!text-white' : '!text-main']"
              >
                {{ formatMoneyRupiah(variant.grandTotal) }}
              </span>
              <span
                :class="[isDarkTheme ? 'text-white' : 'text-[#66738F]']"
                class="md:hidden"
                >/bln</span
              ><span
                :class="[isDarkTheme ? 'text-white' : 'text-[#66738F]']"
                class="tn:hidden md:inline-block"
                >/bulan</span
              >
            </p>
          </div>
          <div v-if="dataProvider.slug === 'netflix'" :class="labelStyle">
            <span v-if="variant.isHost === 1">1 </span>
            <span v-else>2, 3, 6 </span> <span class="md:hidden">Bln</span
            ><span class="tn:hidden md:inline-block">Bulan</span>
          </div>
          <div v-else-if="dataProvider.slug === 'spotify'" :class="labelStyle">
            <span v-if="variant.isHost === 1">1 </span>
            <span v-else>2, 3, 6, 12 </span> <span class="md:hidden">Bln</span
            ><span class="tn:hidden md:inline-block">Bulan</span>
          </div>
          <div
            v-else-if="
              dataProvider.slug === 'canva' ||
              dataProvider.slug === 'microsoft-365'
            "
          >
            <div v-if="variant.duration === 12" :class="labelStyle">
              1 <span class="md:hidden">Thn</span
              ><span class="tn:hidden md:inline-block">Tahun</span>
            </div>
            <div v-else :class="labelStyle">
              1, 3, 6 <span class="md:hidden">Bln</span
              ><span class="tn:hidden md:inline-block">Bulan</span>
            </div>
          </div>
          <div v-else-if="variant.durations === '12'" :class="labelStyle">
            1 <span class="md:hidden">Thn</span
            ><span class="tn:hidden md:inline-block">Tahun</span>
          </div>
          <div v-else :class="labelStyle">
            {{ labelDuration(variant.durations) }}
            <span class="md:hidden">Bln</span
            ><span class="tn:hidden md:inline-block">Bulan</span>
          </div>
        </div>
      </div>
    </div>

    <div class="w-full tn:h-[77px] md:h-[100px]"></div>

    <div class="w-full absolute z-10 bottom-0 left-0 tn:p-2 md:p-[14px]">
      <div class="w-full">
        <div
          class="h-[0.5px] w-full"
          :class="[isDarkTheme ? 'bg-[#1E3665]' : 'bg-[#F6F6F6]']"
        />
        <div class="tn:mt-2 tn:px-1 flex justify-between items-center">
          <div
            class="text-[#4BAC99] flex items-center gap-1"
            role="button"
            @click="showPriceScheme(dataProvider.slug, dataProvider.name)"
          >
            <div
              class="md:w-[16px] md:h-[16px] flex justify-center items-center"
            >
              <img
                class="md:w-full"
                src="/images/icons/atoms/eye.svg"
                alt="open scheme"
              />
            </div>
            <p class="text-[11px] md:text-sm !font-light">Lihat skema harga</p>
          </div>
        </div>
        <div class="relative">
          <Button
            :label="dataProvider.active ? 'Pesan' : 'Segera hadir'"
            :disabled="!dataProvider.active"
            variant="primary"
            class="w-full tn:mt-2 md:mt-3"
            add-class="!rounded-[8px] py-2 md:py-3"
            @click="$emit('on-click-product', dataProvider)"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Button from '~/components/atoms/Button.vue';
import moment from 'moment';
import { currencyFormat } from '~/helpers';
import { getDarkMode } from '~/helpers/utils';

export default {
  components: {
    Button,
  },
  data: () => ({
    moment,
    // darkMode: false,
    screenWidth: 0,
  }),
  props: {
    dataProvider: {
      type: Object,
      default: () => {},
    },
    theme: {
      type: String,
      default: 'light',
    },
  },
  computed: {
    labelStyle() {
      if (this.isDarkTheme) {
        return 'text-[8px] md:text-[10px] text-[#00BA88] bg-[#132E64] px-2 py-[3px] md:px-[14px] md:py-2 leading-[15px] !font-medium rounded-[20px]';
      }
      return 'text-[8px] md:text-[10px] text-[#00BA88] bg-[#E9FAF5] px-2 py-[3px] md:px-[14px] md:py-2 leading-[15px] !font-medium rounded-[20px]';
    },

    cardStyle() {
      if (this.theme === 'dark') {
        return 'bg-[#0E1F41]';
      }
      return 'bg-[#ffff]';
    },
    isDarkTheme() {
      return this.theme === 'dark';
    },
  },
  mounted() {
    // this.isDarkMode = this.getDarkMode();
    this.screenWidth = this.$screenSize.getScreenWidth();

    this.removeResizeListener = this.$screenSize.onScreenWidthChange(
      (width) => {
        this.screenWidth = width;
      }
    );
  },
  beforeDestroy() {
    if (this.removeResizeListener) {
      this.removeResizeListener();
    }
  },
  methods: {
    getDarkMode,

    formatMoneyRupiah(num) {
      return currencyFormat(num);
    },
    showPriceScheme(param1, param2) {
      this.$emit('showPriceScheme', param1, param2);
    },
    checkIsNewProduct(createdDate) {
      const crateDateFormat = moment.unix(createdDate);
      const differentMonth = moment(moment()).diff(
        moment(crateDateFormat),
        'months',
        true
      );
      return differentMonth < 1;
    },
    labelDuration(duration) {
      const isRekafin = this.dataProvider?.slug === 'rekafin' || false;

      if (isRekafin) {
        return '1, 3, 6, 12';
      }
      return duration;
    },
  },
};
</script>

<style lang="css" scoped>
.provider-card {
  box-shadow: 0px 0px 16px rgba(0, 0, 0, 0.06);
}

.font__nunito {
  font-family: 'Nunito Sans', sans-serif;
}

.cloud {
  position: relative;
  z-index: 10;
  width: 38px;
  height: 10.5px;
  background-color: #f5f5f5 !important;
  border-radius: 10px;
  position: relative;
}
.cloud:before {
  content: '';
  position: absolute;
  background-color: #f5f5f5 !important;
  z-index: 15;
  width: 14px;
  height: 14px;
  top: -8px;
  left: 50%;
  transform: translateX(-50%);
  border-radius: 50%;
}

@media screen and (min-width: 600px) {
  .cloud {
    width: 76px;
    height: 21px;
  }
  .cloud:before {
    width: 28px;
    height: 28px;
    top: -14px;
  }
}
</style>
