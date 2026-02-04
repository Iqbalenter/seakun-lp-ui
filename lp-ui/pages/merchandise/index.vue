<template>
  <div class="bg-[#ffff]">
    <NavbarProvider
      @toggleMenu="onToggleNavbarMenu"
      @clickShare="onClickShare"
    />
    <div
      v-if="isOpenMenu"
      class="fixed z-40 top-0 left-0 w-full h-screen bg-black/40"
    ></div>
    <div class="pt-20 px-[20px] md:w-full md:container pb-28">
      <div class="flex items-center gap-2 text-sm">
        <Breadcrumb :text="'List produk'" link-home="/merchandise"            classText='line-clamp-1	text-[12px] leading-[14px] md:text-[14px] md:leading-[16px]'/>
      </div>
      <div
        class="mt-4 grid gap-3 md:gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-5"
      >
        <div
          v-for="data in merchandises"
          :key="data.id"
          @click="detailMerchandise(data.permalink)"
          class="w-full md:max-w-[211px] rounded-lg border border-[#DCE1E0] cursor-pointer"
        >
          <div
            class="rounded-t-lg md:max-w-[211px] h-[160px] md:h-[180px] bg-[#AFE8DC] cursor-pointer"
          >
            <img
              class="w-full md:max-w-[211px] h-[160px] md:h-[180px] rounded-t-lg  object-cover"
              :src="sourceImage(data)"
              :alt="data.name"
            />
          </div>
          <div class="mt-2 mb-3 px-3">
            <div
              class="font-medium text-xs md:text-[14px] leading-[20px] md:leading-[22px]"
            >
              {{ data.name }}
            </div>
            <div
              class="mt-1 text-[#08A081] text-[14px] md:text-[16px] leading-[28px] font-bold"
            >
              {{ currencyFormat(data.price) }}
            </div>
            <div class="mt-1 flex justify-between">
              <div class="flex gap-1 md:gap-[2px]">
                
              </div>
              <div
                class="font-normal text-[10px] text-xs leading-[16px] md:leading-[19.8px]"
              >
                {{ data.salesCount }} terjual
              </div>
            </div>
          </div>
        </div>
        
      </div>
      <div
          class="flex flex-col items-center justify-center mt-4"
          v-if="
            pagination &&
            pagination.numOfPages != pagination.currentPage
          "
        >
          <button
            class="bg-white border-2 border-[#08A081] text-[#08A081] text-[12px] lg:text-base font-bold pt-[12px] pb-[12px] pr-[16px] pl-[16px] rounded-[8px]"
            @click="loadMore"
          >
            Lihat lainnya
          </button>
        </div>
    </div>
  </div>
</template>

<script>
import Breadcrumb from '~/components/atoms/Breadcrumb.vue';
import NavbarProvider from '~/components/mollecules/NavbarProvider.vue';
import { currencyFormat } from '~/helpers/word-transformation';
import MerchandiseServices from '~/services/MerchandiseServices';
export default {
  name: 'Merchandise',
  components: {
    NavbarProvider,
    Breadcrumb,
  },
  data() {
    return {
      MerchandiseServices,
      isOpenMenu: false,
      page: 1,
      limit: 10,
      merchandises: [],
      pagination: {
        currentPage: 1,
        numOfPages: 1,
      },
    };
  },
  mounted() {
    this.fetchMerchandise();
  },
  methods: {
    onToggleNavbarMenu(isOpen) {
      this.isOpenMenu = isOpen;
    },
    sourceImage(data) {
      const { productImages } = data;
      if (productImages) {
        return productImages[0]?.fileUrl ? productImages[0]?.fileUrl : '';
      }
    },
    async loadMore (){
      this.page++;
      this.fetchMerchandise()
    },
    async fetchMerchandise() {
      const params = {
        page: this.page,
        limit: this.limit,
      };
      this.MerchandiseServices = new MerchandiseServices(this);
      const datas = await this.MerchandiseServices.getMerchandise(params);
      this.merchandises.push(...datas.data.data);
      this.pagination = datas.data.pagination;
    },
    onClickShare() {
      this.isShowModalShare = true;
    },
    detailMerchandise(slug) {
      this.$router.push(`/merchandise/${slug}`);
    },
    currencyFormat,
  },
};
</script>

<style></style>