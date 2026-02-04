<template>
  <div class="text-sm font-semibold" :class="{ 'opacity-40': disabled }">
    <div class="relative" :class="{ 'opacity-40': file !== null }">
      <input
        type="file"
        class="absolute top-0 left-0 right-0 bottom-0 opacity-0"
        @change="handleFile"
        :disabled="disabled"
      />
      <div
        class="flex items-center justify-center gap-2 text-white border-none bg-[#FFFFFF57] rounded-[6px] leading-[165%] py-[10px] px-5 w-full"
      >
        <img src="/images/campaign/mission/upload.svg" alt="upload" />
        <p class="whitespace-nowrap">{{ label }}</p>
      </div>
    </div>
    <div class="flex items-center gap-2 mt-3" v-if="file">
      <p
        class="flex-1 font-normal truncate overflow-hidden whitespace-nowrap max-w-[270px] md:max-w-[200px]"
      >
        {{ file?.name }}
      </p>
      <IconTrash @click="onDelete" size="17" class="shrink-0 cursor-pointer" />
    </div>
  </div>
</template>

<script>
import IconTrash from '~/components/icons/Trash.vue';
export default {
  components: {
    IconTrash,
  },
  props: {
    placeholder: {
      type: String,
      default: 'Type here..',
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    label: {
      type: String,
      default: '',
    },
  },
  data() {
    return {
      file: null,
    };
  },
  methods: {
    handleFile(e) {
      const file = e.target.files[0];

      this.file = file;
      this.$emit('onChange', file);
    },
    onDelete() {
      this.file = null;
      this.$emit('onDelete');
    },
  },
};
</script>
