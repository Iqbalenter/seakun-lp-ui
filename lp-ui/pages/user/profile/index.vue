<template>
  <div>
    <div
      class="flex pl-5 pr-[23px] py-[13px] items-center justify-between bg-cover bg-center mb-[24px] rounded-[10px] bg-merch-mobile md:bg-merch-dekstop mt-[28px] lg:mt-0 h-[69px] lg:h-[80px] cursor-pointer"
      @click="supportMerchandise"
    >
      <div class="flex gap-3 items-center">
        <img
          src="/images/merchandise/banner/bags.webp"
          alt=""
          class="w-[38px] h-[34px] lg:w-[50px] lg:h-[45px]"
        />
        <div>
          <div
            class="font-semibold text-[14px] lg:text-[16px] leading-5 lg:leading-5 flex items-center text-[#474747]"
          >
            Dukung Kami Dengan Membeli Merchandise Resmi Seakun
          </div>
          <div
            class="font-medium text-[14px] leading-5 hidden lg:block mt-1 text-[#474747]"
          >
            Yuk, miliki merchandisenya sekarang!
          </div>
        </div>
      </div>
      <div class="w-[18px] h-[18px]">
        <img
          src="/images/merchandise/banner/chevron-up.svg"
          alt=""
          class="!w-[18px] !h-[18px]"
        />
      </div>
    </div>
    <template v-if="!isEdit">
      <header
        class="wrapper-header w-full relative mt-6 md:mt-0 rounded-xl z-0"
      >
        <img
          src="/images/profile-page/mask-header-transaction.png"
          alt="background"
          class="hidden lg:block absolute top-0 right-0 z-10"
        />
        <img
          src="/images/profile-page/mask-header-transaction-mobile.png"
          alt="background"
          class="absolute top-0 right-0 lg:hidden"
        />
        <!-- <div
          class="border-[1px] rounded-xl lg:border-none grid grid-cols-2 sm:grid-cols-4 gap-2 lg:flex items-center h-full w-full pr-10 sm:pr-0 p-4 lg:p-6 gap-y-5 lg:gap-14 xl:gap-20 lg:text-sm text-xs whitespace-nowrap"
        >
          <section class="text-green-seakun-secondary-dark">
            <h3>Berlangganan Sejak</h3>
            <div class="flex items-center gap-2 font-bold mt-2">
              <div class="p-1 bg-[#00BA8812] rounded-[4px]">
                <img
                  src="/images/icons/profile-user/period.svg"
                  alt="period"
                  class="w-5 h-5"
                />
              </div>
              <p>2022</p>
            </div>
          </section>
          <section
            class="text-green-seakun-secondary-dark justify-self-end sm:justify-self-auto"
          >
            <h3>Layanan Seakun</h3>
            <div class="flex items-center gap-2 font-bold mt-2">
              <div class="p-1 bg-[#00BA8812] rounded-[4px]">
                <img
                  src="/images/icons/profile-user/product.svg"
                  alt="product"
                  class="w-5 h-5"
                />
              </div>
              <p>4 Dipakai</p>
            </div>
          </section>
          <section class="text-green-seakun-secondary-dark">
            <h3>Sudah Hemat</h3>
            <div class="flex items-center gap-2 font-bold mt-2">
              <div class="p-1 bg-[#00BA8812] rounded-[4px]">
                <img
                  src="/images/icons/profile-user/voucher.svg"
                  alt="voucher"
                  class="w-5 h-5"
                />
              </div>
              <p>Rp.345.000</p>
            </div>
          </section>
          <section
            class="text-green-seakun-secondary-dark justify-self-end sm:justify-self-auto"
          >
            <h3>Pencapaian User</h3>
            <div class="flex items-center gap-2 font-bold mt-2">
              <div
                class="py-1 px-3 bg-[#00BA8812] flex gap-1 items-center rounded-[20px] min-w-[97px] min-h-[30px]"
              >
                <img
                  src="/images/icons/profile-user/star.svg"
                  alt="star"
                  class="w-[22px] h-[21px]"
                />
                <p class="text-xs">Sebestie</p>
              </div>
            </div>
          </section>
        </div> -->
      </header>
      <div class="">
        <CardProfile
          :is-loading="isLoading"
          :profile="customerData"
          @clickEditButton="isEdit = true"
        />
      </div>
    </template>
    <template v-else>
      <EditProfile
        :profile="customerData"
        :is-loading="isLoading"
        @clickArrow="isEdit = false"
        @onClickCancel="isEdit = false"
        @onUpdateProfile="updateProfile"
      />
    </template>
  </div>
</template>

<script>
import CardProfile from './views/card-profile.vue';
import EditProfile from './views/edit-profile.vue';
import CustomerService from '~/services/CustomerServices';
import { setAvatar } from '~/helpers/tokenAuth';
import { mapActions } from 'vuex';

export default {
  layout: 'profile',
  middleware: 'authorize',
  components: {
    CardProfile,
    EditProfile,
  },
  data() {
    return {
      CustomerService,
      isEdit: false,
      customerData: {},
      isLoading: true,
    };
  },
  mounted() {
    this.CustomerService = new CustomerService(this);
    this.getCustomerDetail();
  },
  methods: {
    supportMerchandise() {
      console.log(this.customerData);
      this.$router.push(`/support-merchandise-products?name=${this.customerData.name}`)
    },
    ...mapActions({
      setUserAvatar: 'setUserAvatar',
    }),
    async getCustomerDetail() {
      this.isLoading = true;
      const { CustomerService } = this;
      try {
        const fetchCustomer = await CustomerService.getCustomerByUid();
        if (fetchCustomer.data) {
          this.customerData = fetchCustomer.data.data;
        }
      } catch (error) {}
      this.isLoading = false;
    },
    async updateProfile(payload) {
      const { CustomerService } = this;
      this.isLoading = true;
      try {
        const fetchUpdateProfile = await CustomerService.updateCustomer(
          payload
        );
        if (fetchUpdateProfile.data) {
          this.$alert.show({
            status: 'success',
            message: 'Data profil berhasil diedit',
          });
          await this.getCustomerDetail();
          setAvatar(this, this.customerData.avatar);
          this.setUserAvatar(this.customerData.avatar);
          this.isEdit = false;
        }
      } catch (error) {
        this.$alert.show({
          status: 'error',
          message:
            'Gagal mengedit data profil. Coba beberapa saat lagi atau hubungi admin',
        });
      }
      this.isLoading = false;
    },
  },
};
</script>

<style scoped>
@media (max-width: 1024px) {
  .wrapper-header {
    background-image: linear-gradient(180deg, #d8fdf3 35%, #fff 65%);
  }
}
@media (min-width: 1024px) {
  .wrapper-header {
    background-image: linear-gradient(180deg, #d8fdf3, #fff);
  }
}

.bg-merch-mobile {
  background-image: url('/images/merchandise/banner/bg-merch-mobile.webp');
}
.bg-merch-desktop {
  background-image: url('/images/merchandise/banner/bg-merch.webp');
}
</style>