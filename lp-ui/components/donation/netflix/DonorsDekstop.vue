<template>
  <div class="bg-[#E9F7F4] border border-[#D0EBE5] rounded-xl p-6 w-[334px]">
    <header class="text-center">
      <p class="text-base lg:text-[20px] font-semibold">Donatur Seakun</p>
      <p class="text-xs">Berikut ini list donatur seakun.</p>
    </header>
    <div
      v-if="donationList.length > 0"
      class="space-y-4 mt-4 h-[730px] lg:h-[815px] overflow-y-scroll hide-scrollbar"
    >
      <div
        v-for="(item, idx) in donationList"
        :key="idx"
        class="bg-white border border-[#EEF5F4] rounded-[6px] text-main p-3 min-h-[100px] cursor-pointer"
        style="box-shadow: 0px 4px 12px 0px #0000001a"
        @click="onPreview(item)"
        @click.stop
      >
        <div class="flex items-center justify-between">
          <section>
            <p class="text-sm capitalize leading-[18px]">
              {{ item.name }}
            </p>
            <p class="mt-2 text-primary font-bold text-lg leading-[21px]">
              {{ currencyFormat(item.nominal) }}
            </p>
          </section>
          <img
            src="/images/donation/quotes.svg"
            alt="quotes"
            class="w-[22px]"
          />
        </div>
        <template v-if="item.message">
          <p class="line-clamp-2 text-sm mt-3 leading-5">
            {{ item.message }}
          </p>
        </template>
        <p class="text-sm text-[#66738F] mt-3">
          {{ formatDate(item) }}
        </p>
      </div>
    </div>
    <div
      class="mt-4 flex gap-2 items-center justify-center cursor-pointer"
      @click="$router.push('/donation/nov2024/list')"
    >
      <p class="text-primary/80 text-sm font-medium">Lihat Semua</p>
      <img
        src="/images/donation/icons/primary-chevron.svg"
        alt="chevron"
        class="w-4"
      />
    </div>
    <DonationPreview
      v-if="isShowModal"
      :data="selected"
      @onClose="isShowModal = false"
    />
  </div>
</template>

<script>
import { currencyFormat } from '~/helpers/word-transformation.js';
import moment from 'moment';
import 'moment/locale/id';
export default {
  data() {
    return {
      moment,
      selected: {},
      isShowModal: false,
    };
  },
  props: {
    data: {
      type: Array,
      default: [],
    },
  },
  computed: {
    donationList() {
      const donationList = this.data;
      if (donationList && donationList.length >= 7) {
        return donationList.slice(0, 7);
      }
      return donationList;
    },
  },
  mounted() {
    moment.locale('id');
  },
  methods: {
    currencyFormat,
    onPreview(item) {
      this.selected = item;
      this.isShowModal = !this.isShowModal;
    },
    formatDate(donation) {
      const { createdAt, modifiedAt } = donation;

      return modifiedAt
        ? moment.unix(modifiedAt).format('ll')
        : moment.unix(createdAt).format('ll');
    },
  },
};
</script>
<style scoped>
/* Hide scrollbar for Chrome, Safari and Opera */
.hide-scrollbar::-webkit-scrollbar {
  display: none;
}

/* Hide scrollbar for IE, Edge and Firefox */
.hide-scrollbar {
  -ms-overflow-style: none; /* IE and Edge */
  scrollbar-width: none; /* Firefox */
}
</style>
