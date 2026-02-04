<template>
  <div
    class="relative z-0 !rounded-[12px] cursor-pointer overflow-hidden"
    :class="`${
      selectedPackage && selectedPackage?.packageName == pkg?.packageName
        ? 'border-2 border-primary'
        : ''
    }`"
    @click="onSelectPackage(pkg)"
  >
    <div
      class="absolute z-10 bottom-0 left-0 w-full h-[39px] md:h-[71px] px-1 flex justify-center items-center pt-1"
      :class="{
        'pt-2': pkg?.packageName == selectedPackage?.packageName,
      }"
    >
      <p class="text-[10px] md:text-[20px] font-bold" :class="labelStyle">
        {{ pkg.packageName }}
      </p>
    </div>
    <div class="relative">
      <img
        @click="onSelectPackage(pkg)"
        class="w-full"
        :class="`${
          selectedPackage && pkg?.packageName === selectedPackage?.packageName
            ? ''
            : 'cursor-pointer'
        }`"
        :src="bgSrc(provider.slug)"
        alt="provider"
      />
    </div>
  </div>
</template>

<script>
import MasterService from '~/services/MasterServices';
import DarkTooltip from '~/components/atoms/DarkTooltip.vue';

export default {
  components: {
    DarkTooltip,
  },
  props: {
    pkg: {
      type: Object,
      default: () => ({}),
    },
    provider: {
      type: Object,
      default: () => ({}),
    },
    selectedPackage: {
      type: Object,
      default: () => ({}),
    },
  },
  watch: {
    pkg: {
      handler() {
        this.isWishlist = this.pkg.isWishlist === 1;
      },
      immediate: true,
    },
  },

  data() {
    return {
      MasterService,
      isWishlist: false,
      isLoadingWishlist: false,
      tooltip: {
        isShow: false,
        message:
          'Aktifkan fitur “Notify Me” agar kamu mendapatkan notifikasi melalui aplikasi Seakun saat layanannya sudah tersedia.',
      },
    };
  },
  computed: {
    labelStyle() {
      if (this.provider?.slug === 'rekafin') {
        return 'text-[#66738F] !pt-3 md:!pt-6 lg:!pt-[20px]';
      }
      return 'text-white';
    },
  },
  methods: {
    onSelectPackage(pkg) {
      this.$emit('onSelectPackage', pkg);
    },
    async onClickWishlist() {
      if (!this.isWishlist) {
        const userUid = this.$cookies.get('uid');
        if (!userUid) {
          this.$alert.show({
            status: 'error',
            title: 'Kamu belum login',
            message: 'Harap login untuk menambahkan ke wishlist',
          });
          return;
        }

        this.isLoadingWishlist = true;
        try {
          this.MasterService = new MasterService(this);
          const payload = {
            packageUid: this.pkg.packageUid,
            providerUid: this.provider.uid,
          };

          const fetchAddWishlist = await this.MasterService.addWishlist(
            payload
          );
          if (fetchAddWishlist.status === 200) {
            this.isWishlist = !this.isWishlist;
            this.$alert.show({
              status: 'success',
              title: 'Berhasil menambahkan ke wishlist',
              message:
                'Notifikasi akan dikirimkan melalui aplikasi jika slot tersedia',
              duration: 10000,
            });
          }
        } catch (error) {
          this.$alert.show({
            status: 'error',
            title: 'Gagal menambahkan ke wishlist',
            message: 'Silahkan coba lagi',
          });
        }
        this.isLoadingWishlist = false;
      }
    },
    bgSrc(slug) {
      if (slug === 'rekafin') {
        return `/images/product/rekafin.png`;
      }
      return `/images/product/${slug}.svg`;
    },
  },
};
</script>

<style>
.animate-bell {
  animation: ping 1s cubic-bezier(0, 0, 0.2, 1);
}
@keyframes ping {
  0% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(2);
    opacity: 1;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}
.animate-loading {
  animation: spin 1.5s linear infinite;
}
@keyframes spin {
  0% {
    transform: rotate(0deg);
    opacity: 1;
  }
  100% {
    transform: rotate(360deg);
    opacity: 1;
  }
}
</style>
