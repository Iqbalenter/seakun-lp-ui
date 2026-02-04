<template>
  <div class="relative" ref="dropdown" :class="{ 'opacity-50': disabled }">
    <div
      class="focus:outline-none text-white placeholder:text-white border-none bg-[#FFFFFF57] rounded-[6px] leading-[165%] py-[10px] px-5 w-full flex items-center gap-2 justify-between cursor-pointer text-sm xl:min-w-[240px]"
      @click="toggleDropdown"
    >
      <p>Pilih grup yang kamu ikuti</p>
      <img
        src="/images/campaign/icons/chevron-dropdown.svg"
        alt="chevron"
        class="w-6 h-6 transition-all ease-in-out"
        :class="[isOpen ? 'rotate-0' : 'rotate-180']"
      />
    </div>
    <div
      class="absolute top-[130%] right-0 left-0 px-5 z-30 bg-[#5C6869] rounded-[6px] space-y-2 transition-all ease-in-out overflow-hidden"
      :class="[isOpen ? 'h-fit py-3' : 'h-0']"
    >
      <section
        v-for="(item, index) in groupList"
        :key="index"
        class="flex gap-2 items-center text-sm cursor-pointer"
        @click="onSelectGroup(item)"
      >
        <img :src="iconSrc(item.name)" alt="radio" class="w-5 h-5" />
        <p>{{ item.name }}</p>
      </section>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    disabled: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      isOpen: false,
      selectedGroup: [],

      groupList: [
        { name: 'Zona Seakun' },
        { name: 'Chingu Space' },
        { name: 'WorkTalks Hub' },
        { name: 'Main Bareng' },
        { name: 'Yang Nonton-Nonton Aja' },
      ],
    };
  },
  mounted() {
    document.addEventListener('click', this.handleClickOutside);
  },
  beforeDestroy() {
    document.removeEventListener('click', this.handleClickOutside);
  },
  methods: {
    toggleDropdown() {
      if (!this.disabled) {
        this.isOpen = !this.isOpen;
      }
    },
    handleClickOutside(e) {
      if (this.$refs.dropdown && !this.$refs.dropdown.contains(e.target)) {
        this.isOpen = false;
      }
    },
    iconSrc(name) {
      const isSelected =
        this.selectedGroup.some((item) => item.name === name) || false;

      const iconName = isSelected ? 'radio-checked' : 'radio';
      return `/images/campaign/icons/${iconName}.svg`;
    },
    onSelectGroup(data) {
      const isExisting = this.selectedGroup.some(
        (item) => item.name === data.name
      );
      if (isExisting) {
        this.selectedGroup = this.selectedGroup.filter(
          (item) => item.name !== data.name
        );
      } else {
        this.selectedGroup.push(data);
      }

      this.$emit('onChange', this.selectedGroup);
    },
  },
};
</script>
