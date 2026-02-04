<template>
  <div
    v-if="group"
    class="p-4 my-8 rounded-[8px] tn:shadow-lg w-[280px] nunito-font card--shadow text-base relative"
    :class="backgroundStyle"
  >
    <div class="flex justify-between items-center">
      <img
        class="max-h-[2.2rem] max-w-[10rem]"
        :src="`/images/product/brand/${group.providerSlug}.png`"
        alt="#"
      />
      <div
        :class="`px-2 py-[1px]  ${
          group.accountGroup.some((el) => el.customerName === '-')
            ? 'bg-[#08A045]'
            : 'bg-[#FB2525]'
        } rounded-full`"
      >
        <p class="text-white text-xs font-bold">
          {{
            group.accountGroup.some((el) => el.customerName === '-')
              ? 'available'
              : 'full'
          }}
        </p>
      </div>
    </div>
    <div class="flex justify-between items-center">
      <p class="my-2 font-bold text-main">Group {{ group.group }}</p>
      <img
        v-if="group.accountGroup.some((el) => el.customerName === '-')"
        src="/images/icons/plus-circle.svg"
        alt="order"
        class="h-[22px] cursor-pointer"
        @click="$emit('click-order', group.providerSlug)"
      />
    </div>
    <div class="h-px w-full bg-[#D1D5DB]/20 my-2"></div>
    <ol class="space-y-1 text-main">
      <li v-for="(member, id) in group.accountGroup" :key="id">
        <span v-if="member.customerName != '-'" class="font-normal"
          >{{ id + 1 }}. {{ setName(member.customerName) }}</span
        >
        <span v-else class="text-[#417465] font-semibold"
          >{{ id + 1 }}. Slot tersedia</span
        >
      </li>
    </ol>
  </div>
</template>

<script>
import Button from '~/components/atoms/Button.vue';

export default {
  components: {
    Button,
  },
  props: {
    group: {
      type: Object,
      default: () => {},
    },
    index: {
      type: Number,
      default: 0,
    },
    isDarkMode: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    backgroundStyle() {
      const { isDarkMode } = this;
      if (isDarkMode) {
        return 'bg-[#ffff]';
      }
      return 'bg-[#ffff]';
    },
  },
  methods: {
    setDisabledBtn(members) {
      return members.some((el) => el.customerName === '-') ? false : true;
    },
    setName(name) {
      let fixName = '';
      if (name.length > 30) {
        let a = name.slice(0, 29);
        let b = name.slice(name.length - 1, name.length);
        fixName = a + b;
      } else {
        fixName = name;
      }
      // const regex = /(?!^)[\s\S](?!$)/g;
      // let arrayName = name.split(' ');
      // let newArr = arrayName.map((e, i) => {
      //   if (i == arrayName.length - 1) {
      //     e = e.replace(regex, '*');
      //     return e;
      //   } else {
      //     return e;
      //   }
      // });
      // newArr = newArr.join(' ');
      return fixName;
    },
    setWidthImage(provider) {
      const theProvider = provider.toLowerCase();
      if (
        theProvider === 'canva' ||
        theProvider === 'disney-hotstar' ||
        theProvider === 'wattpad' ||
        theProvider === 'google-one' ||
        theProvider === 'prime-video'
      ) {
        return 'w-11';
      } else if (
        theProvider === 'apple-one' ||
        theProvider === 'apple-one-premier'
      ) {
        return 'w-20';
      } else {
        return 'w-28';
      }
    },
  },
};
</script>

<style scoped>
.full {
  background-color: #fb2525;
}

.nunito-font {
  font-family: 'Nunito Sans', sans-serif;
}

.card--shadow {
  box-shadow: 0px 10px 15px -3px rgba(0, 0, 0, 0.1);
}
</style>
