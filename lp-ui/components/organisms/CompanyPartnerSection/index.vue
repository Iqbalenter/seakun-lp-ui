<template>
  <div id="company-partner" class="bg-[#2D2D2D]">
    <div class="container">
      <div class="relative -mt-[162px] sm:-mt-[113px] w-full">
        <div
          class="rounded-[15px] md:rounded-2xl lg:rounded-3xl px-4 md:px-6 lg:px-12 overflow-hidden h-[324px] sm:h-[227px] relative z-20"
          style="box-shadow: 2px 0px 10px rgba(0, 0, 0, 0.1)"
          :class="backgroundStyle"
        >
          <div
            class="flex flex-col sm:flex-row justify-between sm:items-center h-full py-7 lg:gap-28 xl:gap-[140px]"
          >
            <div class="text-center sm:text-left">
              <p class="text-title text-main">Partner Seakun</p>
              <p
                class="text-sm md:text-base lg:text-lg mt-2 md:mt-1 font-light text-main/80 leading-5 md:leading-6 lg:leading-7 md:max-w-[414px]"
              >
                Menggandeng perusahaan-perusahaan terkemuka, Seakun hadir untuk
                memberikan layanan terbaik dan meningkatkan pengalaman pengguna.
              </p>
            </div>
            <div v-if="screenWidth >= 768" class="relative">
              <img
                src="/images/partners/border.webp"
                alt="border"
                class="w-full max-w-[420px]"
              />

              <div
                class="-top-[30px] absolute left-8 lg:left-9 right-8 lg:right-9 flex items-center justify-between"
              >
                <div
                  v-for="item in partnership.slice(0, 4)"
                  :key="item.slug"
                  class="relative"
                  @mouseenter="item.hover = true"
                  @mouseleave="item.hover = false"
                >
                  <a 
                    v-if="item.url"
                    :href="item.url"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    class="block cursor-pointer transition-transform hover:scale-110"
                  >
                    <img
                      :src="`/images/partners/${item.slug}.webp`"
                      :alt="item.slug"
                      class="w-[60px]"
                    />
                  </a>
                  <img
                    v-else
                    :src="`/images/partners/${item.slug}.webp`"
                    :alt="item.slug"
                    class="w-[60px]"
                  />
                  <div
                    v-if="item.hover"
                    class="bg-[#2D2D2D] text-white rounded-[6px] text-xs font-bold text-center py-1 px-3 absolute left-8 -bottom-4 w-max text-nowrap pointer-events-none"
                  >
                    <p>{{ item.name }}</p>
                  </div>
                </div>
              </div>
              <div
                class="-bottom-[30px] absolute left-8 lg:left-9 right-8 lg:right-9 flex items-center justify-between"
              >
                <div
                  v-for="item in partnership.slice(4, 8)"
                  :key="item.slug"
                  class="relative"
                  @mouseenter="item.hover = true"
                  @mouseleave="item.hover = false"
                >
                  <a 
                    v-if="item.url"
                    :href="item.url"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    class="block cursor-pointer transition-transform hover:scale-110"
                  >
                    <img
                      :src="`/images/partners/${item.slug}.webp`"
                      :alt="item.slug"
                      class="w-[60px]"
                    />
                  </a>
                  <img
                    v-else
                    :src="`/images/partners/${item.slug}.webp`"
                    :alt="item.slug"
                    class="w-[60px]"
                  />
                  <div
                    v-if="item.hover"
                    class="bg-[#2D2D2D] text-white rounded-[6px] text-xs font-bold text-center py-1 px-3 absolute left-8 -bottom-4 w-max text-nowrap pointer-events-none"
                  >
                    <p>{{ item.name }}</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Mobile -->
            <div class="relative mx-auto pb-8" v-if="screenWidth < 768">
              <img
                src="/images/partners/border.webp"
                alt="border"
                class="w-full max-w-[300px] mx-auto"
              />

              <div
                class="-top-[30px] absolute left-4 right-4 flex items-center justify-between"
              >
                <div
                  v-for="item in partnership.slice(0, 4)"
                  :key="item.slug"
                  class="flex flex-col items-center gap-1"
                >
                  <a 
                    v-if="item.url"
                    :href="item.url"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    class="flex flex-col items-center"
                  >
                    <img
                      :src="`/images/partners/${item.slug}.webp`"
                      :alt="item.slug"
                      class="w-[70px] h-[60px] object-contain"
                    />
                    <p class="text-[9px] text-main/80 font-medium leading-tight text-center max-w-[50px]">
                      {{ item.name }}
                    </p>
                  </a>
                  <div
                    v-else
                    class="flex flex-col items-center"
                  >
                    <img
                      :src="`/images/partners/${item.slug}.webp`"
                      :alt="item.slug"
                      class="w-[70px] h-[60px] object-contain"
                    />
                    <p class="text-[9px] text-main/80 font-medium leading-tight text-center max-w-[50px]">
                      {{ item.name }}
                    </p>
                  </div>
                </div>
              </div>
              <div
                class="-bottom-[10px] absolute left-4 right-4 flex items-center justify-between"
              >
                <div
                  v-for="item in partnership.slice(4, 8)"
                  :key="item.slug"
                  class="flex flex-col items-center"
                >
                  <a 
                    v-if="item.url"
                    :href="item.url"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    class="flex flex-col items-center"
                  >
                    <img
                      :src="`/images/partners/${item.slug}.webp`"
                      :alt="item.slug"
                      class="w-[70px] h-[60px] object-contain"
                    />
                    <p class="text-[9px] text-main/80 font-medium leading-tight text-center max-w-[50px]">
                      {{ item.name }}
                    </p>
                  </a>
                  <div
                    v-else
                    class="flex flex-col items-center"
                  >
                    <img
                      :src="`/images/partners/${item.slug}.webp`"
                      :alt="item.slug"
                      class="w-[70px] h-[60px] object-contain"
                    />
                    <p class="text-[9px] text-main/80 font-medium leading-tight text-center max-w-[50px]">
                      {{ item.name }}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getDarkMode } from '~/helpers/utils';

export default {
  data() {
    return {
      darkMode: false,
      screenWidth: 0,
      partnership: [
        {
          name: 'Xendit',
          slug: 'xendit',
          hover: false,
        },
        {
          name: 'KitaBisa',
          slug: 'kita-bisa',
          hover: false,
        },
        {
          name: 'Mekari',
          slug: 'mekarinew',
          hover: false,
        },
        {
          name: 'Meta',
          slug: 'meta',
          hover: false,
        },
        {
          name: 'LulusMurni',
          slug: 'lulus-murni',
          url: 'https://lulusmurni.com/',
          hover: false,
        },
        {
          name: 'Rekafin',
          slug: 'rekafin',
          url: 'https://rekafin.id/',
          hover: false,
        },
        {
          name: 'Supportseller',
          slug: 'support-seller',
          url: 'https://supportseller.com/',
          hover: false,
        },
        {
          name: 'Envelop',
          slug: 'envelop',
          hover: false,
        },
      ],
    };
  },
  computed: {
    backgroundStyle() {
      if (this.isDarkMode) {
        return 'bg-[#FFFF]';
      }
      return 'bg-[#FFFF]';
    },
  },

  mounted() {
    this.isDarkMode = this.getDarkMode();
    this.screenWidth = this.$screenSize.getScreenWidth();

    this.removeResizeListener = this.$screenSize.onScreenWidthChange(
      (width) => {
        this.screenWidth = width;
      }
    );
  },
  beforeDestroy() {
    if (this.removeResizeListener) {
      this.removeResizeListener();
    }
  },
  methods: {
    getDarkMode,
  },
};
</script>
