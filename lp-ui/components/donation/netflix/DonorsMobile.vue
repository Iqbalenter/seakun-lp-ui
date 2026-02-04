<template>
  <div class="text-main">
    <div
      class="absolute left-[-30px] bg-primary top-10 flex justify-center gap-1 items-center pb-[10px] pt-[6px] px-3 rotate-90 rounded-tr-lg rounded-tl-lg"
      @click="isShow = !isShow"
    >
      <p class="text-sm font-semibold text-white">Donatur</p>
      <img
        src="/images/donation/icons/chevron.svg"
        alt="chevron"
        class="transition-all ease-in-out"
        :class="[isShow ? '-rotate-90' : 'rotate-90']"
      />
    </div>
    <div
      class="overflow-hidden transition-all ease-in-out"
      :class="isShow ? 'h-fit border border-primary rounded-xl  mb-4' : 'h-0 '"
    >
      <div class="text-center px-5 pt-5">
        <p class="text-[20px] font-semibold">Donatur Seakun</p>
        <p class="text-xs pt-1">Berikut ini list donatur seakun.</p>
      </div>
      <div
        v-if="donationList.length > 0"
        class="flex gap-3 overflow-scroll hide-scrollbar px-5 pb-5 pt-4"
      >
        <div
          class="bg-white rounded-lg min-w-[162px] p-3 w-fit border border-[#EEF5F4]"
          style="box-shadow: 0px 4px 12px 0px #0000001a"
          v-for="(item, idx) in donationList"
          :key="idx"
          @click="onPreview(item)"
          @click.stop
        >
          <div class="flex items-center justify-between">
            <section>
              <p class="text-main text-[11px] capitalize">
                {{ item.name }}
              </p>
              <p
                class="text-primary text-sm font-bold md:text-base lg:text-xl 2xl:text-[22px] mt-1"
              >
                {{ currencyFormat(item.nominal) }}
              </p>
            </section>
            <img
              src="/images/donation/quotes.svg"
              alt="quotes"
              class="w-[14px]"
            />
          </div>
          <div class="min-h-[14px] mt-2">
            <p
              class="text-main text-[11px] max-w-[162px] truncate leading-[14px]"
              v-if="item.message"
            >
              {{ item.message }}
            </p>
          </div>
          <p class="text-[11px] text-[#66738F] mt-2">
            {{ formatDate(item) }}
          </p>
        </div>
        <div
          class="bg-white rounded-lg p-3 w-max border border-[#EEF5F4] flex flex-col justify-center"
          @click="$router.push('/donation/nov2024/list')"
          style="box-shadow: 4px 0px 12px 0px #0000001a"
        >
          <p class="text-primary text-[10px] font-semibold">
            Lihat <br />
            Selengkapnya
          </p>
          <img
            src="/images/donation/icons/primary-chevron.svg"
            alt="chevron"
            class="w-[14px]"
          />
        </div>
      </div>
    </div>
    <DonationPreview
      v-if="isShowModal"
      :data="selected"
      @onClose="isShowModal = false"
    />
  </div>
</template>

<script>
import DonationPreview from './DonationPreview';
import { currencyFormat } from '~/helpers/word-transformation.js';
import moment from 'moment';
import 'moment/locale/id';
export default {
  components: {
    DonationPreview,
  },
  data() {
    return {
      moment,
      isShow: false,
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
      if (donationList && donationList.length >= 6) {
        return donationList.slice(0, 6);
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
