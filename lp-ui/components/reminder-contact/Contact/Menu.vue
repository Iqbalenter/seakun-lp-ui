<template>
  <div>
    <div
      class="grid grid-cols-2 w-full mx-auto md:max-w-[328px] border border-[#78CEBD] rounded-lg py-[9px] px-[11px] font-sans"
    >
      <section
        v-for="(item, index) in menus"
        :key="index"
        class="h-[38px] flex items-center justify-center transition-all ease-in-out text-sm lg:text-base cursor-pointer"
        @click="$emit('onSelectMenu', item.label)"
        :class="[
          selectedMenu === item.label
            ? 'text-primary bg-[#CEF6EE] border border-[#ACE4D8] rounded-[6px] font-semibold'
            : 'text-[#808080]',
        ]"
      >
        <p>{{ item.label }}</p>
      </section>
    </div>
    <div
      class="mt-4 font-proxima md:max-w-[500px] lg:max-w-[655px] mx-auto"
      v-if="selectedMenu === 'WhatsApp'"
    >
      <div
        class="border border-[#A0A3BD66] relative px-4 py-[6.5px] rounded-lg"
      >
        <input
          v-model="inputValue"
          type="text"
          class="placeholder-[#A0A3BD] outline-none text-sm w-full bg-[#F7FBFB]"
          placeholder="Masukkan 4 digit terakhir nomor whatsapp"
          @keyup.enter="emitSearch"
          @input="onInput"
        />
        <img
          src="/images/reminder-contact/icons/search.svg"
          alt="search"
          class="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer"
          @click="emitSearch"
        />
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    selectedMenu: {
      type: String,
      default: '',
    },
  },
  data() {
    return {
      inputValue: '',
      typingTimeout: null,
      menus: [
        {
          label: 'WhatsApp',
        },
        {
          label: 'Email',
        },
      ],
    };
  },

  methods: {
    emitSearch() {
      console.log('runrun');

      this.$emit('search', this.inputValue);
    },
    onInput() {
      this.$emit('input', this.inputValue);

      clearTimeout(this.typingTimeout);

      this.typingTimeout = setTimeout(() => {
        this.emitSearch();
      }, 600);
    },
  },
};
</script>
