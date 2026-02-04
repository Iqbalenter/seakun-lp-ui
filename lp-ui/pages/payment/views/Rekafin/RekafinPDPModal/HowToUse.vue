<template>
  <div>
    <p class="hidden lg:block mb-3 text-[20px] font-semibold tracking-[0%]">
      Cara Penggunaan Rekafin
    </p>
    <div
      class="flex gap-3 min-w-full w-full h-12 lg:h-[58px] px-2 lg:px-[14px] pt-[7px] lg:pt-[11.5px] pb-[5px] lg:pb-[10.5px] border border-primary rounded-md bg-white justify-center items-stretch"
    >
      <section
        v-for="(menu, index) in menus"
        :key="index"
        class="text-sm flex-1 flex items-center justify-center cursor-pointer"
        :class="{
          'font-bold border border-[#08A08166] bg-[#08A08133] rounded-md':
            selectedMenu === menu,
        }"
        @click="onSelectMenu(menu)"
      >
        <p>{{ menu }}</p>
      </section>
    </div>
    <div class="mt-3 video-wrapper hide-scrollbar">
      <template v-if="selectedMenu === menus[0]">
        <VideoPlayer :videoSrc="videoSource.whatsapp" autoplay />
      </template>
      <template v-else>
        <VideoPlayer :videoSrc="videoSource.dashboard" autoplay />
      </template>
    </div>
  </div>
</template>

<script>
import VideoPlayer from '~/components/atoms/VideoPlayer.vue';
export default {
  components: {
    VideoPlayer,
  },
  data() {
    return {
      menus: ['WhatsApp', 'Dashboard'],
      selectedMenu: 'WhatsApp',
      videoSource: {
        dashboard:
          'https://storage.googleapis.com/seakunid_prod-bucket/rekafin/WhatsApp%20Video%202025-12-02%20at%2013.39.24.mp4',
        whatsapp:
          'https://storage.googleapis.com/seakunid_prod-bucket/rekafin/WhatsApp%20Video%202025-12-02%20at%2013.39.37.mp4',
      },
    };
  },
  methods: {
    onSelectMenu(menu) {
      this.selectedMenu = menu;
    },
  },
};
</script>
<style scoped>
@media (min-width: 1023px) {
  .video-wrapper {
    height: calc(45vh);
    overflow: hidden;
    overflow-y: scroll;
  }
}
@media (min-width: 1280px) {
  .video-wrapper {
    height: calc(56vh);
    overflow: hidden;
    overflow-y: scroll;
  }
}
@media (min-width: 1536px) {
  .video-wrapper {
    height: calc(60vh);
    overflow: hidden;
    overflow-y: scroll;
  }
}
</style>
