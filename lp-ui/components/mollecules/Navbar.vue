<template>
  <div id="navbar" class="w-full fixed z-40 tn:py-4 lg:py-0 bg-none">
    <div
      v-if="open"
      class="opacity-20 fixed inset-0 z-90 bg-black"
      @click="open = false"
    ></div>
    <div class="static z-0 w-full text-white">
      <div class="container lg:flex lg:justify-between lg:items-center lg:my-1">
        <nuxt-link to="/">
          <div @click="scrollToTop" class="flex items-center gap-1">
            <!-- Seakun -->

            <img
              class="h-6 md:h-8 lg:h-10 relative z-30"
              :src="
                isScroll || open
                  ? '/images/navbar/brand_seakun.svg'
                  : '/images/navbar/brand_seakun_white.svg'
              "
              alt="brand seakun"
            />

            <!-- <img src="/images/ramadan/ramadan-icon.svg" alt="ramadan" /> -->
          </div>
        </nuxt-link>
        <div
          class="absolute tn:top-1 tn:right-0 pr-1 tn:py-4 tn:px-4 md:px-4 lg:top-0 lg:right-0 lg:relative z-100 flex flex-col tn:w-full lg:w-4/5 rounded-b-xl lg:p-0 lg:justify-end lg:flex-row lg:items-center animate-none"
          :class="{ shadow: open, 'bg-[#ffff]': open }"
        >
          <!-- hamburger icon -->
          <!-- sefoursary class (sm:mt-1 md:mt-2 lg:mt-0') -->
          <div class="items-center sm:mt-1 md:mt-2 lg:mt-0">
            <button
              class="lg:hidden rounded-lg focus:outline-none float-right"
              @click="open = !open"
            >
              <svg
                v-if="open"
                fill="#2D2D2D"
                viewBox="0 0 20 20"
                class="w-6 h-6 primary"
              >
                <path
                  fill-rule="evenodd"
                  d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                  clip-rule="evenodd"
                ></path>
              </svg>
              <div class="pt-1 pr-1" v-else>
                <img
                  class="w-[18px] md:w-[20px] -mt-0.5 md:-mt-2"
                  :src="
                    isScroll
                      ? '/images/icons/atoms/hamburger.svg'
                      : '/images/icons/atoms/hamburger-white.svg'
                  "
                  alt="menu"
                />
              </div>
            </button>
          </div>
          <!-- hamburger icon -->

          <nav
            class="tn:flex-col tn:pr-4 md:pr-4 lg:pr-0 md:p-0 lg:mt-0 lg:flex items-start lg:justify-end lg:flex-row"
            v-for="(navbar, id) in navbarLink"
            :class="[{ flex: open, hidden: !open }, id == 0 ? 'mt-6' : 'mt-3']"
            :key="id"
          >
            <div
              class="cursor-pointer tn:text-right text-base lg:text-sm font-light lg:font-semibold text-main rounded-lg md:py-0 md:mt-0 hover:opacity-50 focus:opacity-50 lg:ml-8 xl:ml-10 relative"
              :class="[
                `${navbar.tag === 'profile' ? 'lg:my-1' : 'lg:my-3'}`,
                { 'lg:!text-white': !isScroll },
              ]"
              @click="scrollToSection(navbar)"
            >
              <template v-if="navbar.label === 'Blog'">
                <p>{{ navbar.label }}</p>
              </template>
              <div v-if="navbar.tag === 'profile'">
                <img
                  :src="`/images/profile-page/avatar/${avatar}.svg`"
                  alt="profile"
                  class="rounded-full w-[42px] h-[42px] hidden lg:block border border-[#D8EDEE]"
                />
                <p class="lg:hidden">{{ navbar.label }}</p>
              </div>
              <template v-else-if="navbar.label !== 'Blog'">
                <p class="whitespace-nowrap">{{ navbar.label }}</p>
              </template>
              <template v-if="navbar.tag === 'sekurban'">
                <img
                  class="transition-opacity ease-in-out delay-50 duration-500 absolute -top-1 -right-1 w-[9px]"
                  :class="`${showSpark1 ? 'opacity-100' : 'opacity-20'}`"
                  src="/images/icons/atoms/spark.svg"
                  alt="spark"
                />
                <img
                  class="transition-opacity ease-in-out delay-50 duration-500 absolute bottom-1 -right-2 w-[8px]"
                  :class="`${showSpark2 ? '!opacity-100' : '!opacity-20'}`"
                  src="/images/icons/atoms/spark.svg"
                  alt="spark"
                />
                <img
                  class="transition-opacity ease-in-out delay-50 duration-500 absolute top-0 -right-4 w-[12px]"
                  :class="`${showSpark3 ? '!opacity-100' : '!opacity-20'}`"
                  src="/images/icons/atoms/spark.svg"
                  alt="spark"
                />
              </template>
            </div>
          </nav>

          <!-- login button -->
          <div v-if="!isLoggedin">
            <nuxt-link
              :class="{ flex: open, hidden: !open }"
              to="/login"
              class="h-[42px] justify-center items-center rounded-[8px] text-white font-bold text-sm lg:text-base bg-primary w-fit min-w-[130px] mt-3"
              >Login</nuxt-link
            >
            <nuxt-link
              to="/login"
              class="w-[112px] h-[42px] hidden lg:flex justify-center items-center rounded-[8px] font-semibold text-sm lg:text-base lg:ml-10 border"
              :class="
                isScroll
                  ? 'text-white  border-primary bg-primary'
                  : 'text-white border-white bg-transparent'
              "
            >
              Login
            </nuxt-link>
          </div>
          <!-- login button -->
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Logo from '~/components/atoms/Logo.vue';
import { mapActions, mapGetters } from 'vuex';
import { getDarkMode } from '~/helpers/utils';

export default {
  data() {
    return {
      darkMode: false,
      screenWidth: 0,
      showSpark1: false,
      showSpark2: false,
      showSpark3: false,
      open: false,
      isLoggedin: true,
      isShowModalTHR: false,
      isScroll: false,
      navbarLink: [
        {
          id: 1,
          label: 'Layanan',
          tag: 'provider',
        },
        {
          id: 2,
          label: 'Pengguna',
          tag: 'pengguna',
        },
        {
          id: 3,
          label: 'Cara Pesan',
          tag: 'order-flow',
        },
        {
          id: 4,
          label: 'Testimoni',
          tag: 'testimony',
        },
        {
          id: 5,
          label: 'FAQ',
          tag: 'qna',
        },
        {
          id: 7,
          label: 'Blog',
          tag: 'https://blog.seakun.id/',
        },
        {
          id: 6,
          label: 'Laporan Kendala',
          tag: 'helpCenter',
        },

        // {
        //   id: 7,
        //   label: 'Sequrban',
        //   tag: 'sekurban',
        // },
      ],
      // sefoursary sparkling
      showSpark1: false,
      showSpark2: false,
      showSpark3: false,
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
    this.isDarkMode = this.getDarkMode();
    this.screenWidth = this.$screenSize.getScreenWidth();

    this.removeResizeListener = this.$screenSize.onScreenWidthChange(
      (width) => {
        this.screenWidth = width;
      }
    );

    window.addEventListener('scroll', this.handleScrollEffect);
    const accessToken = this.$cookies.get('ATS');
    if (accessToken) {
      if (!this.avatar) {
        const ava = this.$cookies.get('avatar');
        const newAva = ava ? ava : 'default';
        this.setUserAvatar(newAva);
      }
      const profileMenu = {
        id: 7,
        label: 'Profil',
        tag: 'profile',
      };
      this.navbarLink.push(profileMenu);
      this.isLoggedin = true;
    } else {
      this.isLoggedin = false;
    }
    setInterval(() => {
      this.showSpark1 = !this.showSpark1;
    }, 700);
    setInterval(() => {
      this.showSpark2 = !this.showSpark2;
    }, 800);
    setInterval(() => {
      this.showSpark3 = !this.showSpark3;
    }, 900);
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.handleScrollEffect);
    if (this.removeResizeListener) {
      this.removeResizeListener();
    }
  },
  methods: {
    ...mapActions({
      setUserAvatar: 'setUserAvatar',
    }),
    getDarkMode,
    handleScrollEffect() {
      const myNav = document.getElementById('navbar');
      if (
        document.body.scrollTop >= 50 ||
        document.documentElement.scrollTop >= 50
      ) {
        myNav.classList.add('bg-nav');
        myNav.classList.remove('bg-none');
        this.isScroll = true;
      } else {
        myNav.classList.add('bg-none');
        myNav.classList.remove('bg-nav');
        this.isScroll = false;
      }
    },
    scrollToTop() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
      this.open = false;
    },
    scrollToSection(menu) {
      if (menu.label == 'Blog') {
        window.open(menu.tag, '_blank');
        return;
      }
      if (menu.tag === 'helpCenter') {
        window.open('https://forms.gle/t1AbaxnjEtJr8NAPA', '_blank');
      } else if (menu.tag === 'sekurban') {
        this.$router.push('/sekurban');
      } else if (menu.tag === 'profile') {
        this.$router.push('/user/profile');
      } else {
        this.scrollToElementWithOffset(menu.tag, 25);
        this.open = false;
      }
    },
    scrollToElementWithOffset(elementId, offset) {
      var element = document.getElementById(elementId);
      var elementPosition = element.getBoundingClientRect().top;
      var offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    },
  },
};
</script>

<style scoped>
.bg-nav {
  background-color: #ffff !important;
  box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1) !important;
}
.bg-none {
  background-color: transparent !important;
  box-shadow: none !important;
}
@media (min-width: 800px) {
  .bg-nav {
    background-color: #ffff !important;
    box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1) !important;
    padding-top: 8px !important;
    padding-bottom: 8px !important;
    transition: 1s all ease;
  }
  .bg-none {
    background-color: transparent !important;
    box-shadow: none !important;
    padding-top: 30px !important;
    padding-bottom: 0 !important;
    transition: 1s all ease;
  }
}
@media (max-width: 800px) {
  nav {
    text-transform: uppercase;
  }
}
</style>
