<template>
  <div class="w-full bg-[#203F7D]" :class="backgroundStyle">
    <div
      id="pengguna"
      class="container py-9 sm:py-12 md:py-14 lg:py-[72px] relative text-main"
    >
      <div class="tn:text-center md:text-left">
        <h1 class="text-title">Pengguna Seakun</h1>
        <p
          class="text-sm md:text-base lg:text-lg mt-2 md:mt-1 font-light leading-5 md:leading-6 lg:leading-7 text-main/80"
        >
          Psst! Sudah ada puluhan ribu pengguna dan ribuan grup yang bergabung
          bersama kami!
        </p>
      </div>

      <div class="tn:py-6 container-group w-full">
        <div v-if="!dataProviderList.loading" class="relative z-0">
          <ButtonChevron
            v-if="pillScrollPosition !== 0"
            mode="left"
            class="hidden xl:block absolute z-10 -left-12 top-1/2 transform -translate-y-1/2"
            @click-chevron="scrollPill('left')"
          />
          <div class="flex items-center w-full">
            <div
              id="container-pill"
              class="scroll-provider flex gap-4 overflow-x-auto overscroll-auto tn:-ml-1 px-1 tn:py-2"
            >
              <ProviderPill
                v-for="(provider, id) in dataProviderList.list"
                :key="id"
                :provider="provider"
                :is-loading="dataGroupList.loading"
                :data-group="dataGroupList.list"
                :is-dark-mode="isDarkMode"
                class="tn:mt-2 flex-none cursor-pointer"
                :class="{
                  'high-light ': provider.slug === highlight,
                }"
                @selectProvider="selectProvider"
              />
            </div>
          </div>
          <ButtonChevron
            v-if="!isPillEndScroll"
            mode="right"
            class="hidden xl:block absolute z-10 -right-12 top-1/2 transform -translate-y-1/2"
            @click-chevron="scrollPill('right')"
          />
        </div>
        <div
          v-else
          class="scroll-provider flex space-x-8 overflow-x-auto overscroll-auto tn:-ml-1 tn:px-1 tn:py-2"
        >
          <div
            class="max-w-sm w-72 h-16 py-3 px-3 tn:rounded-[8px] tn:shadow-md flex space-x-2 items-center justify-center"
            v-for="(item, index) in shimmerInitialData"
            :key="index"
          >
            <div class="shimmer h-8 w-96"></div>
          </div>
        </div>

        <div v-if="!dataGroupList.loading" class="relative z-0">
          <template v-if="dataGroupList.list.length > 0">
            <ButtonChevron
              v-if="groupScrollPosition !== 0"
              mode="left"
              class="hidden xl:block absolute z-10 -left-12 top-1/2 transform -translate-y-1/2"
              @click-chevron="scrollGroup('left')"
            />
            <div class="flex items-center w-full">
              <div
                id="container-card"
                class="scroll-provider flex space-x-6 overflow-x-auto overscroll-auto tn:-ml-1 tn:px-1 tn:py-2"
              >
                <GroupCard
                  v-for="(group, id) in dataGroupList.list"
                  :key="id"
                  :group="group"
                  class="my-2 h-full flex-none"
                  @click-order="onClickOrderProvider"
                  :index="id"
                  :is-dark-mode="isDarkMode"
                />

                <div
                  class="relative min-w-[84px] md:min-w-[120px] my-9 flex items-center px-2 border border-[#E8F5F3] rounded-lg overflow-hidden cursor-pointer bg-[#ffff]"
                  @click="toCustomerPage"
                  v-if="dataGroupList.list && dataGroupList.list.length >= 5"
                >
                  <div class="mx-auto relative z-20">
                    <p
                      class="text-[11px] md:text-sm font-medium leading-5 md:leading-[22px]"
                    >
                      Lihat <br />Selengkapnya
                    </p>
                    <img
                      src="/images/icons/atoms/arrow-green-bold.svg"
                      alt="arrow"
                      class="mt-1"
                    />
                  </div>
                  <img
                    src="/images/background/user-group/shape.webp"
                    alt="shape"
                    class="absolute h-full top-0 bottom-0 z-10 hidden md:block"
                    loading="lazy"
                  />
                  <img
                    src="/images/background/user-group/shape-mobile.webp"
                    alt="shape"
                    class="absolute h-full top-0 bottom-0 z-10 md:hidden"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
            <ButtonChevron
              v-if="!isGroupEndScroll"
              mode="right"
              class="hidden xl:block absolute z-10 -right-12 top-1/2 transform -translate-y-1/2"
              @click-chevron="scrollGroup('right')"
            />
          </template>

          <GroupNotFound v-else class="w-full" />
        </div>
        <div
          v-else
          class="scroll-provider flex space-x-6 overflow-x-auto overscroll-auto tn:-ml-1 tn:px-1 tn:py-2"
        >
          <div
            class="flex-none"
            v-for="(item, index) in shimmerInitialData"
            :key="index"
          >
            <UserCardShimmer class="my-8" />
          </div>
        </div>
      </div>

      <ModalPackages
        :is-show="isShowModalPackages"
        :provider="dataPackages"
        @onClose="onCloseModalPackages"
        :slug="provider"
        @choosePacket="choosePacket"
      />
    </div>
  </div>
</template>

<script>
import ProviderPill from '~/components/mollecules/ProviderPill.vue';
import GroupCard from '~/components/mollecules/GroupCard.vue';
import Button from '~/components/atoms/Button.vue';
import ButtonChevron from '~/components/atoms/ButtonChevron.vue';
import CardShimmer from '~/components/mollecules/CardShimmer';
import UserCardShimmer from './views/group-card-loading.vue';
import ModalPackages from '~/components/organisms/ProductSection/views/ModalPackages.vue';
import { mapGetters, mapActions } from 'vuex';
import waitForElement from '~/helpers/utility.js';
import { getDarkMode } from '~/helpers/utils';
import GroupNotFound from './views/group-not-found.vue';

export default {
  data() {
    return {
      isDarkMode: false,
      screenWidth: 0,
      shimmerInitialData: Array(4),
      provider: '',
      isShowModalPackages: false,
      dataPackages: {},
      highlight: 'youtube',
      pillScrollPosition: 0,
      groupScrollPosition: 0,
      isPillEndScroll: false,
      isGroupEndScroll: false,
      providerUid: '',
    };
  },
  components: {
    ProviderPill,
    GroupCard,
    Button,
    ButtonChevron,
    CardShimmer,
    ModalPackages,
    UserCardShimmer,
    GroupNotFound,
  },
  computed: {
    ...mapGetters({
      dataProviderList: 'getProviders',
      dataGroupList: 'getGroups',
      dataCardVariant: 'getDataCardVariant',
      filterGroup: 'getFilterGroup',
    }),

    backgroundStyle() {
      if (this.isDarkMode) {
        return 'bg-[#ffff]';
      }
      return 'bg-[#ffff]';
    },
  },
  mounted() {
    this.isDarkMode = this.getDarkMode();
    this.screenWidth = this.$screenSize.getScreenWidth();

    this.removeResizeListener = this.$screenSize.onScreenWidthChange(
      (width) => {
        this.screenWidth = width;
      }
    );

    this.waitForElement('#container-pill').then((elm) => {
      elm.addEventListener('scroll', () => {
        const pillMaxScrollWidth = elm.scrollWidth - elm.clientWidth;
        this.pillScrollPosition = elm.scrollLeft;
        if (this.pillScrollPosition >= pillMaxScrollWidth) {
          this.isPillEndScroll = true;
        } else {
          this.isPillEndScroll = false;
        }
      });
    });
    this.waitForElement('#container-card').then((elm) => {
      elm.addEventListener('scroll', () => {
        const groupMaxScrollWidth = elm.scrollWidth - elm.clientWidth;
        this.groupScrollPosition = elm.scrollLeft;
        if (this.groupScrollPosition >= groupMaxScrollWidth - 1) {
          this.isGroupEndScroll = true;
        } else {
          this.isGroupEndScroll = false;
        }
      });
    });
  },
  beforeDestroy() {
    if (this.removeResizeListener) {
      this.removeResizeListener();
    }
  },
  methods: {
    ...mapActions({
      fetchGroup: 'applyFilterGroup',
      setSelectedProvider: 'setSelectedProvider',
      setDataCardVariant: 'setDataCardVariant',
    }),
    getDarkMode,
    scrollPill(direction) {
      if (direction === 'right') {
        document.getElementById('container-pill').scrollLeft += 600;
      } else {
        document.getElementById('container-pill').scrollLeft -= 600;
      }
    },
    scrollGroup(direction) {
      if (direction === 'right') {
        document.getElementById('container-card').scrollLeft += 600;
      } else {
        document.getElementById('container-card').scrollLeft -= 600;
      }
    },
    selectProvider(provider) {
      this.setSelectedProvider(provider);
      this.fetchGroup(provider.uid);
      this.highlight = provider.slug;
      this.providerUid = provider.uid;
    },
    toCustomerPage() {
      this.$router.push(
        `/info/customers?provider=${this.highlight}&id=${this.filterGroup.providerUid}`
      );
    },
    onClickOrderProvider() {
      if (!this.providerUid) {
        this.providerUid = this.dataProviderList.list[0].uid;
      }
      this.$router.push(
        `/provider?name=${this.highlight}&id=${this.providerUid}`
      );
    },
    onClickOrder(provider) {
      if (provider.toLowerCase() === 'microsoft') {
        this.provider = 'microsoft365';
      } else {
        this.provider = provider;
      }
      this.dataProviderList.list.forEach((providers) => {
        if (providers.slug.toLowerCase() === this.provider.toLowerCase()) {
          this.dataPackages = providers;
        }
      });
      this.isShowModalPackages = true;
    },
    onCloseModalPackages() {
      this.isShowModalPackages = false;
    },
    choosePacket(packet) {
      const data = {
        ...this.dataCardVariant,
        isPo: packet.isPo,
        isHost: packet.isHost,
      };
      this.setDataCardVariant(data);

      this.$router.push(
        `/order?provider=${this.provider}&variant_id=${packet.uid}&package_id=${packet.packageUid}`
      );
    },
    waitForElement,
  },
};
</script>

<style scoped>
.scroll-provider::-webkit-scrollbar {
  display: none;
}
.scroll-provider {
  -ms-overflow-style: none; /* IE and Edge */
  scrollbar-width: none; /* Firefox */
}
.high-light {
  border: 2px solid #08a081;
  box-shadow: 2px 0px 15px rgba(45, 45, 45, 0.12);
}
#container-card {
  scroll-behavior: smooth;
}
#container-pill {
  scroll-behavior: smooth;
}
</style>
