<template>
  <ModalBase :is-show="isShow" @onClose="$emit('onClose')" :share="true">
    <div class="bg-white rounded-[12px] p-[16px] md:p-[20px] max-w-[460px]">
      <div class="text-center text-sm md:text-base">
        <h3
          class="font-bold text-black text-[16px] md:text-[18px] max-w-[250px] md:max-w-[300px] mx-auto md:mx-[68.5px]"
        >
        Yuk ajakin teman buat patungan di Seakun
        </h3>
      </div>
      <div
        class="mt-4 flex border-[1px] bg-[#E3F8F4] border-[#CBEBE2] max-w-full md:max-w-[420px] h-[69px] md:h-[74px] py-3 pl-3 gap-3 rounded-[10px]"
      >
        <img
          class="w-[45px] md:w-[50px]"
          :src="logoSrc(provider.slug)"
          alt="loading"
        />
        <div class="flex flex-col justify-center">
          <span class="text-black text-[14px] md:text-[16px] font-semibold">{{provider.name}} - {{ packageName }}</span>
            
            <span class="text-black text-[12px] md:text-[14px] font-normal">{{ currencyFormat(grandTotal) }}</span>
        </div>
      </div>
      <div>
        <p
          class="mt-4 md:mt-5 text-black text-[14px] md:text-[16px] font-semibold"
        >
          Mau bagikan lewat mana?
        </p>
      </div>
      <div class="mt-2 md:mt-3 max-w-[420px] flex">
        <div
          class="w-[70px] h-[64px] flex flex-col items-center cursor-pointer"
          @click="onClickShareLink('whatsapp')"
        >
          <img
            class="w-[32px] md:w-[38px]"
            src="/images/icon/whatsapp.svg"
            alt="loading"
          />
          <span class="text-black text-[10px] md:text-[12px] font-normal"
            >Whatsapp</span
          >
        </div>
        <div
          class="w-[70px] h-[64px] flex flex-col items-center cursor-pointer"
          @click="onClickShareLink('telegram')"
        >
          <img
            class="w-[32px] md:w-[38px]"
            src="/images/icon/telegram.svg"
            alt="loading"
          />
          <span class="text-black text-[10px] md:text-[12px] font-normal"
            >Telegram</span
          >
        </div>
        <div
          class="w-[70px] h-[64px] flex flex-col items-center cursor-pointer"
          @click="onClickShareLink('line')"
        >
          <img
            class="w-[32px] md:w-[38px]"
            src="/images/icon/line.svg"
            alt="loading"
          />
          <span class="text-black text-[10px] md:text-[12px] font-normal"
            >Line</span
          >
        </div>
        <div
          class="w-[70px] h-[64px] flex flex-col items-center cursor-pointer"
          @click="onClickShareLink('x')"
        >
          <img
            class="w-[32px] md:w-[38px]"
            src="/images/icon/x.svg"
            alt="loading"
          />
          <span class="text-black text-[10px] md:text-[12px] font-normal"
            >x</span
          >
        </div>
        <div
          class="w-[70px] h-[64px] flex flex-col items-center cursor-pointer"
          @click="onClickShareLink('email')"
        >
          <img
            class="w-[32px] md:w-[38px]"
            src="/images/icon/email.svg"
            alt="loading"
          />
          <span class="text-black text-[10px] md:text-[12px] font-normal"
            >Email</span
          >
        </div>
        <div
          class="w-[70px] h-[64px] flex flex-col items-center cursor-pointer"
          @click="onClickShareLink('copy')"
        >
          <img
            class="w-[32px] md:w-[38px]"
            src="/images/icon/salin.svg"
            alt="loading"
          />
          <span class="text-black text-[10px] md:text-[12px] font-normal"
            >Salin link</span
          >
        </div>
      </div>
    </div>
  </ModalBase>
</template>

<script>
import ModalBase from '~/components/atoms/ModalBase.vue';
import { currencyFormat } from '~/helpers/word-transformation';

export default {
  components: {
    ModalBase,
  },
  props: {
    isShow: {
      type: Boolean,
      default: false,
    },
    provider: {
      type: Object,
      default: () => {},
    },
    variant: {
      type: Object,
      default: () => {},
    },
  },
  computed: {
    grandTotal (){
      return this.variant?.grandTotal

    },
    packageName (){
      return this.variant?.name
    },
    linkProduct() {
      const domain = window.location.origin;
      return `${domain}/sekeranjang/product-detail?product_id=${this.product.uid}`;
    },
  },
  methods: {
    currencyFormat,
    async onClickShareLink(target) {
      const link = window.location.origin + '' + this.$route.fullPath;
      const pesan =  `Yuk patungan langganan ${this.provider.name} di Seakun.id. Lebih hemat dan legal. Buruan, slot terbatas! `
      if (target === 'line') {
        const share = `https://social-plugins.line.me/lineit/share?text=${encodeURIComponent(pesan)}&url=${encodeURIComponent(
          link
        )}`;
        window.open(share, '_blank');
      } else if (target === 'x') {
        const share = `https://www.x.com/share?url=${encodeURIComponent(
          link
        )}&text=${encodeURIComponent(pesan)}`;
        window.open(
          share,
          '_blank',
          'left=0,top=0,width=550,height=450,personalbar=0,toolbar=0,scrollbars=0,resizable=0'
        );
      } else if (target === 'whatsapp') {
        const share = `https://api.whatsapp.com/send?text=${encodeURIComponent(pesan)}${encodeURIComponent(
          link
        )}`;
        window.open(share, '_blank');
      } else if (target === 'telegram') {
        const share = `https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent(pesan)}`;
        window.open(share, '_blank');
      } else if (target === 'email') {
        const share = `https://mail.google.com/mail?fs=1&tf=cm&su=${encodeURIComponent(pesan)}&body=${encodeURIComponent(link)}`;
        window.open(share, '_blank');
      } else if (target === 'copy') {
        if(navigator.clipboard){
          await navigator.clipboard.writeText(link);
          this.$alert.show({
            status: 'success',
            message: `Berhasil Salin Link`,
          });
        } else {
        }
      }
    },
    logoSrc(slug) {
      return `/images/icons/${slug}.svg`;
    },
  },
};
</script>

<style></style>