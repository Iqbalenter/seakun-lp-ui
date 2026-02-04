<template>
  <div>
    <!-- tab menu additional info for mobile -->
    <div
      class="rounded-t-[10px] bg-[#EFFAF8] overflow-x-auto overscroll-auto hide-scrollbar border border-[#A0A3BD26]/[15%] lg:hidden"
    >
      <div class="flex items-center gap-[4px]">
        <div
          v-for="(menu, id) in bottomMenus"
          :key="id"
          class="min-w-max pt-[15px] px-3 text-sm"
          :class="`${
            menu.value == selectedMenu.value
              ? 'text-primary font-bold'
              : ' cursor-pointer text-[#66738F]'
          }`"
          @click="
            menu.value !== selectedMenu.value
              ? (selectedMenu = menu)
              : (selectedMenu = selectedMenu),
              onSelectMenu(menu)
          "
        >
          <p class="px-[15px]">
            {{ menu.name }}
          </p>
          <div
            class="mt-[10px]"
            :class="`${
              menu.value == selectedMenu.value
                ? 'border-b-2 border-green-seakun-secondary-dark underlined'
                : ' cursor-pointer'
            }`"
          ></div>
        </div>
      </div>
    </div>
    <!-- tab menu additional info for mobile -->

    <!-- tab menu additional info for desktop -->
    <div
      class="hidden lg:block rounded-t-[10px] border p-3 border-[#A0A3BD]/[35%]"
    >
      <div class="flex items-center">
        <div
          v-for="(menu, id) in bottomMenus"
          :key="id"
          class="min-w-max p-[15px] text-base"
          :class="`${
            menu.value == selectedMenu.value
              ? ' bg-[#DFF6F2] rounded-[8px] font-bold text-primary'
              : ' cursor-pointer text-[#66738F]'
          }`"
          @click="
            menu.value !== selectedMenu.value
              ? (selectedMenu = menu)
              : (selectedMenu = selectedMenu),
              onSelectMenu(menu)
          "
        >
          <p class="px-[15px]">{{ menu.name }}</p>
        </div>
      </div>
    </div>
    <!-- tab menu additional info for desktop -->

    <!-- content menu additional info -->
    <div
      class="border border-[#A0A3BD]/[35%] rounded-b-[10px] p-[12px] bg-[#ffff] text-xs md:text-sm"
    >
      <div v-if="selectedMenu.value == 'information'">
        <BannerInformationNetflix
          v-if="providerSlug === 'netflix' && selectedPackage.host === 0"
          class="mb-3"
          :with-icon="false"
        />
        <BannerInfoProvider
          v-if="priceScheme?.priceInfo"
          class="mb-3"
          :with-icon="false"
          :text="priceScheme?.priceInfo"
        />
        <div
          v-if="priceScheme?.importantNotes"
          class="p-[12px] bg-[#FFE1E1] leading-5 lg:leading-6 mb-3 rounded-[4px]"
        >
          <p class="font-bold">Catatan:</p>
          <div v-html="priceScheme?.importantNotes"></div>
        </div>
        <div class="p-[12px] bg-[#EEFDFA] leading-5 lg:leading-6 rounded-[4px]">
          <div v-html="priceScheme?.additionalInfo"></div>
        </div>
      </div>

      <div
        v-else-if="selectedMenu.value == 'orderScheme'"
        class="space-y-[6px] lg:space-y-[10px] relative"
      >
        <div
          v-for="(scheme, id) in priceScheme?.schemes"
          :key="id"
          class="flex gap-[8px] lg:gap-[12px] items-start relative z-30"
        >
          <div
            class="w-[18px] lg:w-[24px] h-[18px] lg:h-[24px] rounded-full bg-[#00BA88] text-white flex justify-center items-center text-[11px] lg:text-[14px] mt-[2px] lg:mt-0"
          >
            {{ id + 1 }}
          </div>
          <p class="text-[12px] lg:text-[14px] max-w-[90%] lg:mt-[2px]">
            {{ scheme }}
          </p>
        </div>
      </div>

      <template v-else-if="selectedMenu.value == 'group'">
        <template v-if="!isLoadingGroup">
          <div v-if="providerGroups.length > 0">
            <div class="flex flex-wrap justify-center gap-[12px] lg:gap-[20px]">
              <GroupCard
                v-for="(group, id) in providerGroups"
                :key="id"
                :group="group"
                :provider="providerSlug"
                :index="id"
              />
            </div>
            <a
              :href="`/info/customers?provider=${providerSlug}&id=${providerUid}`"
              target="_blank"
              class="mt-[12px] lg:mt-[16px] flex gap-[8px] justify-center items-center w-full text-primary"
            >
              <p>Show more</p>
              <img
                src="/images/icons/atoms/chevron-green.svg"
                alt="show more"
              />
            </a>
          </div>
          <div v-else class="rounded-[8px] py-6 border text-center w-full">
            <p class="text-sm lg:text-base">Belum ada grup</p>
          </div>
        </template>
        <div v-else class="flex flex-wrap gap-[12px] lg:gap-[20px]">
          <GroupCardShimmer />
          <GroupCardShimmer />
        </div>
      </template>
    </div>
    <!-- content menu additional info -->
  </div>
</template>

<script>
import MasterService from '~/services/MasterServices';
import BannerInformationNetflix from '~/components/mollecules/BannerInformationNetflix.vue';
import BannerInfoProvider from '~/components/mollecules/BannerInfoProvider.vue';
import GroupCardShimmer from './group-card-shimmer.vue';
import GroupCard from './group-card.vue';

export default {
  components: {
    BannerInformationNetflix,
    BannerInfoProvider,
    GroupCardShimmer,
    GroupCard,
  },
  props: {
    providerSlug: {
      type: String,
      default: '',
    },
    providerUid: {
      type: String,
      default: '',
    },
    selectedPackage: {
      type: Object,
      default: () => {},
    },
    priceScheme: {
      type: Object,
      default: () => {},
    },
  },
  data() {
    return {
      MasterService,
      selectedMenu: {},
      isLoadingGroup: false,
      bottomMenus: [
        {
          name: 'Informasi',
          value: 'information',
        },
        {
          name: 'Skema Berlangganan',
          value: 'orderScheme',
        },
        {
          name: 'Grup Patungan',
          value: 'group',
        },
      ],
      providerGroups: [],
      paramProviderGroup: {
        page: 1,
        limit: 4,
        providerUid: '',
      },
    };
  },
  mounted() {
    this.paramProviderGroup.providerUid = this.providerUid
    this.MasterService = new MasterService(this);
    this.selectedMenu = this.bottomMenus[0];
    this.limitGroupByScreenSize();
  },
  methods: {
    onSelectMenu(menu) {
      if (menu.value == 'group' && this.providerGroups.length == 0) {
        this.getProviderGroup();
      }
    },
    async getProviderGroup() {
      this.isLoadingGroup = true;
      const { MasterService, paramProviderGroup } = this;
      try {
        const fetchGroup = await MasterService.getAccountGroups(
          paramProviderGroup
        );
        if (fetchGroup.data) {
          const { data } = fetchGroup.data;
          this.providerGroups = data ? data : [];
        }
      } catch (error) {
        console.log(error);
      }
      this.isLoadingGroup = false;
    },
    limitGroupByScreenSize() {
      let screen = window.innerWidth;
      let limitGroup = 3;
      if (screen <= 1024) {
        limitGroup = 4;
      } else {
        limitGroup = 3;
      }
      this.paramProviderGroup.limit = limitGroup;
    },
  },
};
</script>
