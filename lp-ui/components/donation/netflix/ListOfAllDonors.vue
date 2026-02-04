<template>
  <div class="container pt-[60px] md:pt-[70px] lg:pt-[84px]">
    <div class="pt-5 md:pt-10 lg:pt-[55px] xl:pt-[70px] pb-20">
      <div
        @click="$router.back()"
        class="flex items-center gap-1 cursor-pointer"
      >
        <img
          src="/images/donation/icons/back-arrow.svg"
          alt="back"
          class="w-[22px] md:w-6"
        />
        <p class="text-xs md:text-sm text-[#6D7588]">Kembali</p>
      </div>
      <div class="mt-5 md:mt-7 lg:mt-10">
        <div v-if="isFetchingDonations">
          <div class="flex justify-center flex-wrap gap-3 md:gap-4 lg:gap-5">
            <section
              v-for="(item, idx) in 8"
              :key="idx"
              class="w-full max-w-[500px] md:w-[180px] lg:w-[210px] xl:w-[265px] bg-white p-4 border border-[#EEF5F4] rounded-lg text-main cursor-pointer"
              style="box-shadow: 0px 4px 12px 0px #0000001a"
            >
              <div class="flex items-center justify-between">
                <section>
                  <p
                    class="rounded w-10 lg:w-20 h-4 bg-slate-200 animate-pulse"
                  />
                  <p
                    class="rounded w-14 lg:w-28 h-5 bg-slate-200 animate-pulse mt-2"
                  ></p>
                </section>
                <img
                  src="/images/donation/quotes.svg"
                  alt="quotes"
                  class="w-5 md:w-[22px]"
                />
              </div>
              <div class="mt-4 w-20 h-3 animate-pulse bg-slate-200 rounded" />
              <div class="mt-2 w-28 h-3 animate-pulse bg-slate-200 rounded" />
            </section>
          </div>
        </div>
        <div v-else>
          <div
            v-if="donationsList.length > 0"
            class="flex gap-3 lg:gap-5 flex-wrap justify-center"
            :class="{ '!justify-start': donationsList.length < 3 }"
          >
            <section
              v-for="(item, idx) in donationsList"
              :key="idx"
              class="w-full max-w-[500px] sm:w-[180px] lg:w-[210px] xl:w-[265px] bg-white p-4 border border-[#EEF5F4] rounded-lg text-main cursor-pointer"
              style="box-shadow: 0px 4px 12px 0px #0000001a"
              @click="onPreview(item)"
              @click.stop
            >
              <div class="flex items-center justify-between">
                <section class="max-w-[80%]">
                  <p
                    class="text-sm lg:text-base truncate max-w-[300px] xl:max-w-[200px] capitalize"
                  >
                    {{ item.name }}
                  </p>
                  <p class="mt-1 lg:mt-2 text-lg font-bold text-primary">
                    {{ currencyFormat(item.nominal) }}
                  </p>
                </section>
                <img
                  src="/images/donation/quotes.svg"
                  alt="quotes"
                  class="w-5 lg:w-[22px]"
                />
              </div>
              <div class="sm:min-h-[40px] mt-2 lg:mt-3">
                <p class="line-clamp-2 text-sm" v-if="item.message">
                  {{ item.message }}
                </p>
              </div>
              <p class="text-sm text-[#66738F] mt-3">
                {{ formatDate(item) }}
              </p>
            </section>
          </div>
          <div
            v-if="
              donationsList.length < pagination.numOfResults &&
              pagination.numOfResults > 8
            "
            class="cursor-pointer flex gap-2 items-center justify-center mt-5 lg:mt-10"
          >
            <p
              @click="getAllDonations"
              class="text-sm font-semibold text-primary"
            >
              Show more
            </p>
            <img
              src="/images/donation/icons/chevron-green.svg"
              alt="chevron"
              class="w-3 -rotate-90"
            />
          </div>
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
import MasterService from '~/services/MasterServices';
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
      MasterService,
      moment,
      donationsList: [],
      isFetchingDonations: true,
      selected: {},
      isShowModal: false,
      params: {
        page: 1,
        limit: 8,
        donationType: '',
        isDisplayed: '1',
      },
      pagination: {},
    };
  },
  computed: {
    donationType() {
      const type = this.$route.params.type;
      return type;
    },
  },
  mounted() {
    this.MasterService = new MasterService(this);
    this.getDonations();
  },
  methods: {
    currencyFormat,
    async getDonations() {
      try {
        this.isFetchingDonations = true;
        const { donationType } = this;
        if (donationType) {
          this.params.donationType = donationType;
        }

        const donationsRes = await this.MasterService.getDonations(this.params);
        const { data } = donationsRes.data;
        const { pagination } = donationsRes.data;
        if (data) {
          this.donationsList = data;
          this.pagination = pagination;
        }
      } catch (error) {
        console.log('error', error);
      } finally {
        this.isFetchingDonations = false;
      }
    },
    async getAllDonations() {
      try {
        this.isFetchingDonations = true;
        const { donationType } = this;
        if (donationType) {
          this.params.donationType = donationType;
        }

        const param = {
          page: this.params.page,
          donationType: this.params.donationType,
          isDisplayed: '1',
        };

        const donationsRes = await this.MasterService.getDonations(param);
        const { data } = donationsRes.data;
        const { pagination } = donationsRes.data;
        if (data) {
          this.donationsList = data;
          this.pagination = pagination;
        }
      } catch (error) {
        console.log('error', error);
      } finally {
        this.isFetchingDonations = false;
      }
    },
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