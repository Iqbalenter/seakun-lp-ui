<template>
  <no-ssr>
    <teleport to="body" v-if="isShow">
      <div class="fixed z-50 top-0 left-0 bottom-0 right-0 bg-black/60">
        <div
          class="container-sekurban-new flex items-center justify-center w-full h-full"
        >
          <div
            class="bg-[#9BD1C6] w-full max-w-[400px] md:max-w-[500px] lg:max-w-[600px] xl:max-w-[720px] relative py-8 px-[14px] md:px-5 lg:px-6 xl:px-10 rounded-xl"
          >
            <img
              src="/images/campaign/modal/x-bold.svg"
              alt="close"
              class="absolute top-3 right-[10px] cursor-pointer"
              @click="$emit('onClose')"
            />
            <div
              class="text-sm lg:text-base text-center leading-[22px] lg:leading-[26px]"
            >
              <p v-if="title" class="text-base lg:text-[20px] font-bold mb-1">
                {{ title }}
              </p>
              <slot />
            </div>
          </div>
        </div>
      </div>
    </teleport>
  </no-ssr>
</template>

<script>
import Teleport from 'vue2-teleport';
export default {
  components: {
    Teleport,
  },
  props: {
    isShow: {
      type: Boolean,
      default: false,
    },
    title: {
      type: String,
      default: '',
    },
  },
};
</script>
