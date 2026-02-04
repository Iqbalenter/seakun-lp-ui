<template>
  <div class="navbar__shadow w-full h-max md:!h-auto fixed z-50 bg-[#ffff]">
    <div
      class="navbar__shadow--mobile md:container bg-[#ffff] block md:flex md:justify-between md:items-center py-3 border-b border-[#ffff] md:border-none"
    >
      <div
        class="flex justify-between items-center px-[20px] md:px-0 md:container"
      >
        <nuxt-link to="/" class="">
          <img
            class="h-[40px]"
            src="/images/navbar/brand_seakun.svg"
            alt="brand seakun"
          />
        </nuxt-link>
        <div class="flex md:hidden gap-3">
          <img
            v-if="isShare"
            @click="$emit('clickShare')"
            class="w-[24px]"
            src="/images/icon/share.svg"
            alt="share"
          />
          <div
            role="button"
            class="flex items-center justify-center"
            @click="(isOpen = !isOpen), $emit('toggleMenu', isOpen)"
          >
            <img
              v-if="!isOpen"
              class="w-[24px]"
              src="/images/icons/atoms/hamburger.svg"
              alt="menu"
            />
            <img
              v-else
              class="w-[24px]"
              src="/images/icons/atoms/close-menu.svg"
              alt="tutup menu"
            />
          </div>
        </div>
      </div>
      <div>
        <div v-if="!isLoggedin" class="hidden md:flex items-center gap-[16px]">
          <nuxt-link
            class="w-full md:w-[120px] h-[36px] md:h-[46px] font-bold flex justify-center items-center border border-primary bg-[#ffff] text-primary rounded-[4px] md:rounded-[8px]"
            to="/login"
          >
            <p>Masuk</p>
          </nuxt-link>
          <nuxt-link
            class="w-full md:w-[120px] h-[36px] md:h-[46px] font-bold flex justify-center items-center border border-primary bg-primary text-white rounded-[4px] md:rounded-[8px]"
            to="/register"
          >
            <p>Daftar</p>
          </nuxt-link>
        </div>
        <nuxt-link v-else to="/user/profile">
          <img
            :src="`/images/profile-page/avatar/${avatar}.svg`"
            alt="profile"
            class="rounded-full w-[42px] h-[42px] hidden md:block border border-[#D8EDEE]"
          />
        </nuxt-link>
      </div>
    </div>

    <div
      class="md:hidden overflow-hidden transition-all ease-in-out duration-300 bg-white"
      style="box-shadow: 2px 1px 10px 0px #00000014"
      :class="`${
        !isOpen ? 'max-h-0 opacity-0 -mt-20' : 'h-auto opacity-100 mt-0'
      }`"
    >
      <div
        v-if="!isLoggedin"
        class="grid grid-cols-2 items-center gap-3 mt-5 mx-auto w-[321px]"
      >
        <nuxt-link
          class="w-full h-[36px] font-bold flex justify-center items-center border border-primary bg-[#ffff] text-primary rounded-[4px]"
          to="/login"
        >
          <p>Masuk</p>
        </nuxt-link>
        <nuxt-link
          class="w-full h-[36px] font-bold flex justify-center items-center border border-primary bg-primary text-white rounded-[4px]"
          to="/register"
        >
          <p>Daftar</p>
        </nuxt-link>
      </div>
      <div v-else class="py-3 border-b">
        <nuxt-link class="" to="/user/profile">
          <div class="mx-auto w-[321px] md:w-full flex items-center gap-3">
            <img
              :src="`/images/profile-page/avatar/${avatar}.svg`"
              alt="profile"
              class="rounded-full w-[42px] h-[42px] border border-[#D8EDEE]"
            />
            <p>Profil</p>
          </div>
        </nuxt-link>
      </div>
      <nuxt-link to="/">
        <div class="my-4 flex items-center gap-1 mx-auto w-[321px] md:w-full">
          <img src="/images/icons/atoms/home.svg" alt="kembali" />
          <p>Kembali ke Beranda</p>
        </div>
      </nuxt-link>
    </div>
  </div>
</template>

<script>
import Logo from '~/components/atoms/Logo.vue';
import { mapActions, mapGetters } from 'vuex';

export default {
  data() {
    return {
      isOpen: false,
      isShare: false,
      isLoggedin: true,
    };
  },
  components: {
    Logo,
  },
  computed: {
    ...mapGetters({
      avatar: 'getAvatar',
    }),
  },
  mounted() {
    const username = this.$cookies.get('username');
    if (username) {
      if (!this.avatar) {
        const ava = this.$cookies.get('avatar');
        const newAva = ava ? ava : 'default';
        this.setUserAvatar(newAva);
      }
      this.isLoggedin = true;
    } else {
      this.isLoggedin = false;
    }
    if (
      $nuxt.$route.path == '/provider' ||
      $nuxt.$route.name == 'merchandise-slug'
    ) {
      this.isShare = true;
    }
  },
  methods: {
    ...mapActions({
      setUserAvatar: 'setUserAvatar',
    }),
  },
};
</script>

<style scoped>
@media (max-width: 767px) {
  .navbar__shadow--mobile {
    box-shadow: 2px 1px 10px 0px #00000014;
  }
}
@media (min-width: 767px) {
  .navbar__shadow {
    box-shadow: 2px 1px 10px 0px #00000014;
  }
}
</style>
