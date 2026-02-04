<template>
  <div
    class="bg__image text-white pt-[75px] md:pb-[74px] relative"
    id="rescue-mission"
  >
    <div class="container-sekurban-new">
      <header class="text-center">
        <p
          class="font-semibold text-[20px] md:text-[24px] lg:text-[27px] xl:text-[30px] leading-7 md:leading-8 lg:leading-9 xl:leading-[44px]"
        >
          Selesaikan Misi, Menangkan Hadiah
        </p>
        <p
          class="mt-1 text-sm md:text-base xl:text-[18px] leading-6 lg:leading-7"
        >
          Berikut ini misi-misi yang harus kamu selesaikan dalam menguak
          keberadaan Minsea.
        </p>
      </header>
      <div
        class="flex flex-col md:flex-row flex-wrap gap-3 md:gap-5 lg:gap-y-6 lg:gap-x-9 items-center md:justify-center relative z-20 mt-7 md:mt-8"
      >
        <section
          v-for="(mission, index) in missionList"
          :key="index"
          class="mission__bg font-semibold w-full max-w-[300px] lg:max-w-[349px] h-[395px] lg:h-[460px] bg-cover bg-center pt-[70px] pl-[43px] pr-9"
        >
          <p class="text-sm lg:text-lg leading-[100%]">File {{ index + 1 }}:</p>
          <p class="text-base lg:text-[20px] mt-1 leading-[100%]">
            {{ mission.name }}
          </p>
          <img
            :src="`/images/campaign/mission-file/conan-${index + 1}.webp`"
            alt="detective"
            class="w-[146px] lg:w-[170px] mx-auto mt-[10px] lg:mt-4"
          />
          <div class="flex justify-between mt-8 lg:mt-10 items-center">
            <div>
              <div v-if="mission.status !== 'idle'">
                <LabelStatus
                  :status="mission.status"
                  :isComplete="mission.isComplete"
                />
              </div>
            </div>
            <div>
              <Button
                v-if="!isLoggedIn"
                label="Login Untuk Memulai"
                variant="primary"
                class="!font-semibold !text-xs lg:text-sm !px-2 lg:!px-3 lg:!py-2 !py-[7px] !rounded-[5px] lg:!rounded-[6px] !min-w-[100px]"
                @click="goToLoginPage"
              >
              </Button>
              <Button
                v-else
                :label="labelBtn(mission.status)"
                :disabled="!isLoggedIn"
                variant="primary"
                disabled
                class="!font-semibold !text-xs lg:text-sm !px-2 lg:!px-3 lg:!py-2 !py-[7px] !rounded-[5px] lg:!rounded-[6px] !min-w-[100px]"
                @click="onClickMissionBtn(index + 1)"
              />
            </div>
          </div>
        </section>
      </div>
    </div>
    <img
      src="/images/campaign/mission-file/spider-web-mobile.webp"
      alt="spider-web"
      class="absolute left-0 top-[918px] w-[183px] md:hidden"
    />
    <img
      src="/images/campaign/mission-file/spider-web.webp"
      alt="spider-web"
      class="absolute left-0 bottom-20 lg:bottom-[100px] xl:bottom-[197px] w-[200px] xl:w-[250px] hidden md:block"
    />
    <img
      src="/images/campaign/mission-file/spider-mobile.png"
      alt="spider"
      class="w-full mt-5 md:hidden"
    />
  </div>
</template>

<script>
import Button from '~/components/atoms/Button.vue';
import { mapGetters } from 'vuex';
import LabelStatus from './base/LabelStatus.vue';
export default {
  components: {
    Button,
    LabelStatus,
  },
  data() {
    return {
      defaultMissionList: [
        {
          name: 'MISI FLEXING HEMAT',
          id: 11,
          isComplete: 0,
          status: 'idle',
        },
        {
          name: 'MISI WAKTU KRITIS',
          id: 12,
          isComplete: 0,
          status: 'idle',
        },
        {
          name: 'MISI SUARA AKSI',
          id: 13,
          isComplete: 0,
          status: 'idle',
        },
        {
          name: 'MISI BUKTI LAPANGAN',
          id: 14,
          isComplete: 0,
          status: 'idle',
        },
        {
          name: 'MISI SIARAN TERBUKA',
          id: 15,
          isComplete: 0,
          status: 'idle',
        },
      ],
    };
  },
  computed: {
    ...mapGetters({
      gameLog: 'campaign/getGameLog',
    }),
    missionList() {
      if (this.gameLog?.missions) {
        const missionFilter = this.gameLog?.missions.filter(
          (item) => item.id > 10 && item.id < 16
        );

        return missionFilter;
      }
      return this.defaultMissionList;
    },

    isLoggedIn() {
      return this.$cookies.get('ATS');
    },
  },
  methods: {
    labelBtn(status) {
      return ['pending', 'approved', 'rejected', 'lost'].includes(status)
        ? 'Lihat Misi'
        : 'Selesaikan Misi';
    },
    onClickMissionBtn(missionNumber) {
      this.$router.push(`Anniv5eakun/file/${missionNumber}`);
    },
    goToLoginPage() {
      this.$router.push({
        path: '/login',
        query: { redirect: this.$route.fullPath },
      });
    },
  },
};
</script>
<style scoped>
@media (max-width: 767px) {
  .bg__image {
    background-image: linear-gradient(to bottom, #242828, #093333);
  }
}
@media (min-width: 768px) {
  .bg__image {
    background-image: linear-gradient(to bottom, #242828, #093333);
  }
}
.mission__bg {
  background-image: url('/images/campaign/mission-file/mission-bg.webp');
}
</style>
