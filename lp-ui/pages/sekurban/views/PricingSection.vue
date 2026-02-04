<template>
  <div class="bg-[#420D92] relative">
    <img
      class="md:hidden h-auto w-[300px] left-0 absolute"
      src="/images/sekurban-new/mobile-star.webp"
      alt="background"
    />
    <img
      class="hidden md:block h-auto md:w-[900px] absolute"
      src="/images/sekurban-new/desktop-star.webp"
      alt="background"
    />
    <div
      id="pricing-sekurban"
      class="flex flex-col lg:flex-row lg:justify-between items-end"
    >
      <div class="hidden lg:block w-1/4">
        <img src="/images/sekurban-new/desktop-cow-left.webp" width="300px" />
      </div>
      <div
        class="w-full lg:w-2/4 text-center mx-0 lg:mx-20 mt-[41.5px] md:my-[44px] lg:my-[44px] container-sekurban-new"
      >
        <div class="mb-[10px] md:mb-4">
          <div
            class="text-xs md:text-sm font-bold bg-white/20 text-white py-1 lg:py-1.5 px-2 lg:px-3 inline-block rounded-lg relative w-fit mx-auto"
          >
            <p>Rincian Biaya</p>
          </div>
          <h2
            class="text-white text-xl md:text-2xl lg:text-3xl font-bold mt-2 mb-1 md:mb-3"
          >
            Biaya Patungan Sapi kurban
          </h2>
          <p class="text-white text-xs md:text-sm font-normal leading-[22px]">
            Berikut ini rincian biaya sapi kurban pada program yang diadakan
            oleh <span class="font-bold">Seakun</span> dan
            <span class="font-bold">Kitabisa</span>
          </p>
        </div>
        <section class="mb-4 md:mb-5">
          <img
            src="/images/illustration/labels-can-pay-twice.webp"
            alt="installment-payment"
            class="w-[200px] h-[46px] md:w-[261px] md:h-[59px] mx-auto"
          />
        </section>
        <div class="bg-[#28055D] rounded-xl border-2 p-3 lg:p-4">
          <div class="flex flex-col gap-1 lg:gap-3">
            <div class="flex justify-between items-center">
              <div class="flex gap-2 items-center">
                <img
                  src="/images/sekurban-new/icons/wallet.svg"
                  class="w-5 h-5"
                />
                <span
                  class="text-xs md:text-sm lg:text-base font-semibold text-white"
                  >Harga Sapi</span
                >
              </div>
              <span
                class="text-xs md:text-sm lg:text-base font-semibold text-white"
                >Rp11.300.000</span
              >
            </div>
            <div class="flex justify-between items-center">
              <div class="flex gap-2 items-center">
                <img
                  src="/images/sekurban-new/icons/person.svg"
                  class="w-5 h-5"
                />
                <span
                  class="text-xs md:text-sm lg:text-base font-semibold text-white"
                  >Harga Per orang (7 orang)</span
                >
              </div>
              <span
                class="text-xs md:text-sm lg:text-base font-semibold text-white"
                >Rp1.614.286</span
              >
            </div>
            <div class="flex justify-between items-center">
              <div class="flex gap-2 items-center">
                <img
                  src="/images/sekurban-new/icons/price-tag.svg"
                  class="w-5 h-5"
                />
                <span
                  class="text-xs md:text-sm lg:text-base font-semibold text-white"
                  >Biaya Admin Seakun</span
                >
              </div>
              <span
                class="text-xs md:text-sm lg:text-base font-semibold text-white"
                >Rp135.714</span
              >
            </div>
          </div>
          <button
            class="bg-primary rounded-lg py-3 px-4 w-full mt-4 lg:mt-6 text-white font-semibold text-xs md:text-sm lg:text-base"
            @click="$emit('onClickOrder')"
            :disabled="
              isLoadingProviderSekurban || isLoadingOrder || !isSekurbanOpen
            "
          >
            <div class="" v-if="isLoadingProviderSekurban || isLoadingOrder">
              <div>
                <i class="fa-solid fa-circle-notch fa-spin"></i>
                Loading...
              </div>
            </div>
            <div class="flex justify-between" v-else>
              <p>Total Biaya Per orang</p>
              <p>Rp1.750.000</p>
            </div>
          </button>
        </div>
      </div>
      <div class="hidden lg:block w-1/4">
        <img src="/images/sekurban-new/desktop-cow-right.webp" width="300px" />
      </div>
    </div>
    <img
      class="md:hidden h-auto"
      src="/images/sekurban-new/mobile-illustration.webp"
      alt="background"
    />
  </div>
</template>

<script>
import { mapGetters } from 'vuex';
import Button from '~/components/atoms/Button.vue';

export default {
  components: {
    Button,
  },
  data() {
    return {
      isSekurbanOpen: false,
    };
  },
  computed: {
    ...mapGetters({
      isLoadingProviderSekurban: 'getIsLoadingProviderSekurban',
      isLoadingOrder: 'getLoadingCreateOrder',
    }),
  },
};
</script>

<style scoped>
.bg-desc {
  background: rgba(70, 195, 163, 0.4);
}
button:disabled {
  border: 1px solid #a9e0d5 !important;
  background-color: #a9e0d5 !important;
  color: #ffffff !important;
}
button:hover:disabled {
  border: 1px solid #a9e0d5 !important;
  background-color: #a9e0d5 !important;
  color: #ffffff !important;
}
.fa {
  margin-left: -12px;
  margin-right: 8px;
}
</style>