<template>
  <ModalProduct :is-show="isShow" @onClose="$emit('onClose')" :share="true">
    <div class="bg-white rounded-[12px] p-[16px] md:p-[40px] w-[320px] md:w-[680px]">
      <div class="md:w-[600px] rounded-xl">
        <div class="text-[16px] md:text-[24px] font-bold leading-7">
          {{title}}
        </div>
        <div
          class="w-full  md:w-[600px] h-[256px] md:h-[400px] bg-[#AFE8DC] rounded-[14px] relative mt-6"
        >
          <img
            class="w-[285px] md:w-[600px] h-[256px] md:h-[400px] rounded-[14px] object-cover"
            :src="`${selectedImage}`"
            :alt="`${selectedImage}`"
          />
          <div class="absolute inset-0 flex items-center justify-between px-[8.5px] md:px-3">
            <img
              src="/images/merchandise/Previous.svg"
              alt=""
              class="w-7 h-7  md:w-8 md:h-8 cursor-pointer"
              @click="changeIndicator('prev')"
            />
            <img
              src="/images/merchandise/Next.svg"
              alt=""
              class="w-7 h-7  md:w-8 md:h-8 cursor-pointer"
              @click="changeIndicator('next')"
            />
          </div>
        </div>
        <div class="flex gap-3 mt-4">
          <div v-for="(image, id) in images">
            <div
              class="w-[78px] bg-[#AFE8DC] rounded-lg cursor-pointer"
              :class="
                selectedImage == image.fileUrl ? 'border border-[#08A081]' : ''
              "
            >
              <img
                :src="`${image.fileUrl}`"
                :alt="`${image.fileName}`"
                @click="changeImage(image.fileUrl)"
                class="w-[64px] h-[64px] md:w-[78px] md:h-[78px] rounded-lg object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </ModalProduct>
</template>

<script>
import ModalProduct from '~/components/atoms/ModalProduct.vue';

export default {
  components: {
    ModalProduct,
  },
  data() {
    return {};
  },
  props: {
    isShow: {
      type: Boolean,
      default: false,
    },
    images: {
      type: Array,
      default: [],
    },
    title: {
      type: String,
      default: '',
    },
    selectedImage: {
      type: String,
      default: '',
    },
  },

  methods: {
    changeImage(img) {
      this.selectedImage = img;
    },
    changeIndicator(direction) {
      console.log(direction);
      const currentIndex = this.images.findIndex(
        (image) => image.fileUrl === this.selectedImage
      );
      console.log(this.images);
      console.log(currentIndex);

      if (direction === 'prev') {
      
        this.selectedImage =
          currentIndex > 0
            ? this.images[currentIndex - 1].fileUrl
            : this.images[this.images.length - 1].fileUrl;
      } else if (direction === 'next') {
        this.selectedImage =
          currentIndex < this.images.length - 1
            ? this.images[currentIndex + 1].fileUrl
            : this.images[0].fileUrl;
      }
    },
  },
};
</script>

<style></style>