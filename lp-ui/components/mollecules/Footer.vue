<template>
  <div class="footer relative" :class="classMain">
    <div :class="classContainer">
      <div
        class="pt-6 md:pt-10 lg:pt-[52px] md:grid md:grid-cols-2 md:justify-items-center lg:grid-cols-5 lg:gap-8 lg:justify-center border-t-[.5px] relative border-[#B3B6BC]"
        :class="classText"
      >
        <div
          class="max-w-md md:row-span-3 lg:col-span-2 md:pr-10 xl:pr-16 text-sm font-light md:font-medium relative z-30"
        >
          <div class="mb-4 md:pb-5">
            <img
              class="h-7 md:h-9 lg:h-10"
              src="/images/navbar/brand_seakun.svg"
              alt="tentang seakun"
            />
          </div>
          <p class="leaing-5 lg:leading-6">
            Platform pertama di Indonesia yang memberikan layanan Berlangganan
            Bersama agar dapat menikmati fitur premium dengan proses
            berlangganan yang praktis, legal, aman dan murah
          </p>
          <div class="flex gap-4 mt-4 md:hidden relative z-30">
            <a :href="getSeakunContact.instagram" target="_blank"
              ><img
                src="/images/footer/instagram.svg"
                alt="instagram icon"
                class="w-6 h-6"
            /></a>
            <a :href="getSeakunContact.twitter" target="_blank"
              ><img
                src="/images/footer/twitter.svg"
                alt="twitter icon"
                class="w-6 h-6"
            /></a>
            <a :href="getSeakunContact.linkedin" target="_blank"
              ><img
                src="/images/footer/linkedin.svg"
                alt="linkedin icon"
                class="w-6 h-6"
            /></a>
          </div>
          <div
            class="text-sm leading-[22px] max-w-[312px] mt-4 md:mt-5 relative z-30"
          >
            <p>
              Sudah terdaftar sebagai penyedia media elektronik di Komdigi
              <img
                src="/images/icons/atoms/shield-check.svg"
                alt="check"
                class="inline w-[18px] h-[18px] mb-1"
              />
            </p>
          </div>
        </div>
        <div class="mt-8 md:mt-4 relative z-30">
          <h1 class="text-lg font-bold leading-[18px]">Seakun</h1>
          <ul
            class="mt-2 md:mt-9 lg:mt-10 text-sm font-light md:font-medium space-y-1 md:space-y-3 leading-6"
          >
            <li>
              <nuxt-link class="hover:no-underline" to="/about-us"
                >Tentang Kami</nuxt-link
              >
            </li>

            <li>
              <nuxt-link class="hover:no-underline" to="/info/scheme-of-price"
                >Skema Harga</nuxt-link
              >
            </li>
            <li>
              <nuxt-link class="hover:no-underline" to="/terms-of-use"
                >Syarat dan Ketentuan</nuxt-link
              >
            </li>
            <li>
              <nuxt-link class="hover:no-underline" to="/privacy-policy"
                >Kebijakan Privasi</nuxt-link
              >
            </li>
            <li>
              <a
                class="hover:no-underline"
                href="https://forms.gle/t1AbaxnjEtJr8NAPA"
                target="_blank"
                >Laporan Kendala</a
              >
            </li>
            <li>
              <a
                class="hover:no-underline"
                href="https://blog.seakun.id/"
                target="_blank"
                >Blog Seakun</a
              >
            </li>
            <li>
              <nuxt-link to="/tip">Tip untuk Seakun</nuxt-link>
            </li>
            <!-- <li>
            <nuxt-link class="hover:no-underline" to="/"
              >Karir
              <span v-if="isHiring" class="hiring text-primary font-mono">
                ..we're hiring</span
              >
            </nuxt-link>
          </li> -->
          </ul>
        </div>
        <div class="mt-8 md:mt-4 relative z-30">
          <h1 class="text-lg font-bold leading-[18px]">Produk</h1>
          <ul
            class="mt-2 md:mt-9 lg:mt-10 text-sm font-light md:font-medium space-y-1 md:space-y-3 leading-6"
          >
            <li @click="scrollTo('provider')">
              <nuxt-link class="hover:no-underline" to="/"
                >Produk Digital</nuxt-link
              >
            </li>
            <li @click="scrollTo('product-ondemand')">
              <nuxt-link class="hover:no-underline" to="/"
                >Produk Non Digital</nuxt-link
              >
            </li>
            <!-- <li>
            <nuxt-link class="hover:no-underline" to="/"
              >Program Patungan</nuxt-link
            >
          </li> -->
            <!-- <li>
            <nuxt-link class="hover:no-underline" to="/"
              >Program Sekeranjang</nuxt-link
            >
          </li> -->
            <li class="relative max-w-max">
              <nuxt-link class="hover:no-underline" to="/sekurban"
                >Sequrban</nuxt-link
              >
            </li>
            <li class="relative max-w-max">
              <nuxt-link class="hover:no-underline" to="/seglowup"
                >SeGlowUp</nuxt-link
              >
              <!-- <img
                class="transition-opacity ease-in-out delay-50 duration-500 absolute top-0 -right-1 w-[9px]"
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
              /> -->
            </li>
            <li class="relative max-w-max"></li>
            <li class="relative max-w-max">
              <nuxt-link
                class="hover:no-underline flex items-center gap-1"
                to="/rekafin"
              >
                <p>Rekafin</p>
                <img
                  src="/images/icons/atoms/new-label.svg"
                  alt="new"
                  class="w-[30px] lg:w-[34px] md:mb-0.5"
                />
              </nuxt-link>
            </li>
          </ul>
        </div>
        <div class="mt-8 md:mt-4 relative z-30">
          <h1 class="text-lg font-bold leading-[18px]">Hubungi Kami</h1>
          <div
            class="mt-2 md:mt-9 lg:mt-10 text-sm font-light md:font-medium space-y-1 md:space-y-3 leading-6"
          >
            <div class="flex space-x-2">
              <img src="/images/footer/email-icon.svg" alt="#" />
              <a :href="`mailto:${contact.email}`">
                <p>{{ getSeakunContact.email }}</p>
              </a>
            </div>
            <!-- <div class="flex space-x-2">
            <img src="/images/footer/telegram.svg" alt="#" />
            <a href="https://t.me/seakunid">@seakunid (telegram)</a>
          </div> -->
            <div class="flex space-x-2 items-center">
              <img src="/images/footer/whatsapp.svg" alt="#" />
              <a :href="whatsappLink" target="_blank">{{
                getSeakunContact.wa
              }}</a>
            </div>
            <div class="flex space-x-2 items-start">
              <img class="ml-1" src="/images/footer/time-circle.svg" alt="#" />
              <div class="space-y-1">
                <p class="font-bold">Jam Operasional</p>
                <p class="font-semibold">Setiap Hari</p>
                <p class="font-semibold">09.00 - 21.00 WIB</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        class="flex justify-center md:justify-between items-center pb-5 mt-8 md:mt-[50px] lg:mt-[70px] xl:mt-20 text-sm font-light md:font-medium relative z-30"
        :class="classText"
      >
        <p>&copy; 2020 - {{ currentYear }} PT Seakun Global Teknologi</p>
        <div class="gap-4 hidden md:flex">
          <a
            v-for="(item, index) in socialMediaLinks"
            :key="index"
            :href="item.link"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              :src="`/images/footer/${item.name}.svg`"
              :alt="item.name"
              class="w-8 h-8"
            />
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { contact, socialMediaLinks } from '~/constants/contact';
import { formatToWhatsApp } from '~/helpers/utils';
import moment from 'moment';
import { mapGetters, mapActions } from 'vuex';
export default {
  props: {
    classContainer: {
      typeof: String,
      default: 'container',
    },
    classWrapper: {
      typeof: String,
      default: '',
    },
    classMain: {
      typeof: String,
      default: 'bg-white pb-10',
    },
    classText: {
      typeof: String,
      default: 'text-main',
    },
  },
  data() {
    return {
      contact,
      socialMediaLinks,
      isHiring: false,
      showSpark1: false,
      showSpark2: false,
      showSpark3: false,
    };
  },
  computed: {
    ...mapGetters({ getSeakunContact: 'getSeakunContact' }),
    whatsappLink() {
      const { phoneNumber } = this.contact;
      if (phoneNumber) {
        return `${this.getSeakunContact.waLink}`;
      }
    },
    currentYear() {
      return moment().utcOffset(7).format('YYYY');
    },
  },
  mounted() {
    setInterval(() => {
      this.showSpark1 = !this.showSpark1;
    }, 700);
    setInterval(() => {
      this.showSpark2 = !this.showSpark2;
    }, 800);
    setInterval(() => {
      this.showSpark3 = !this.showSpark3;
    }, 900);
    this.fetchSeakunContact();
  },
  methods: {
    ...mapActions({ fetchSeakunContact: 'fetchSeakunContact' }),
    formatToWhatsApp,
    scrollTo(id) {
      const section = document.getElementById(id);
      section.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
        inline: 'nearest',
      });
    },
  },
};
</script>
