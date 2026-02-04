<template>
  <div
    id="unique-code"
    class="bg__image py-[52px] md:px-[70px] lg:py-[90px] relative"
  >
    <img
      src="/images/campaign/lottery-code/spider-web.webp"
      alt="spider-web"
      class="absolute hidden xl:block left-0 top-1/2 -translate-y-1/2 w-[100px]"
    />
    <div class="container-sekurban-new">
      <header class="text-center leading-7 text-white">
        <p class="text-[20px] md:text-[24px] lg:text-[28px] font-semibold">
          Kode Undian yang Terkumpul
        </p>
        <p class="text-sm md:text-base lg:text-lg mt-1 md:mt-2">
          Berikut ini kode undian yang sudah berhasil kamu kumpulkan.
        </p>
      </header>
      <div
        class="mt-8 md:mt-10 flex flex-wrap gap-x-9 gap-y-3 md:gap-x-[60px] md:gap-y-6 lg:gap-x-[80px] lg:gap-y-8 2xl:gap-x-[110px] justify-center"
      >
        <section
          v-for="(item, index) in missionList"
          :key="index"
          class="w-[120px] md:w-[140px] lg:w-[200px] bg-[#081A1C] flex items-center justify-center gap-2 md:gap-3 h-[50px] md:h-[58px] lg:h-[72px] relative text-white"
        >
          <p
            class="text-sm md:text-base lg:text-[24px] font-semibold tracking-[0%]"
          >
            {{ item.uniqueCode || '-' }}
          </p>
          <img
            v-if="item.uniqueCode"
            @click="onClickCopy(item.uniqueCode)"
            src="/images/campaign/lottery-code/copy.svg"
            alt="copy"
            class="w-[14px] md:w-4 md:h-4 lg:w-5 lg:h-5 h-[14px] cursor-pointer"
          />
          <!--  -->
          <img
            src="/images/campaign/lottery-code/card-left.png"
            alt="card"
            class="h-[50.3px] md:h-[58px] lg:h-[72px] w-4 md:w-5 lg:w-[27px] absolute top-0 -left-4 md:-left-5 lg:-left-[27px]"
          />
          <img
            src="/images/campaign/lottery-code/card-right.png"
            alt="card"
            class="h-[50.3px] md:h-[58px] lg:h-[72px] w-4 md:w-5 lg:w-[27px] absolute top-0 -right-[11px] md:-right-[19px] lg:-right-[26px]"
          />
        </section>
      </div>
      <div class="flex justify-center w-full">
        <Button
          :is-loading="isLoadingSubmitAttendance"
          label="Absen Live Undian"
          variant="primary"
          addClass="!w-full mx-auto mt-6 lg:mt-8 text-[20px] font-bold h-16 rounded-lg sm:!max-w-[280px]"
          @click="onClickAttendLive"
        />
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import Button from '~/components/atoms/Button.vue';

export default {
  components: {
    Button,
  },
  data() {
    return {
      uniqueCodeListDefault: [
        {
          id: 11,
          uniqueCode: '',
        },
        {
          id: 12,
          uniqueCode: '',
        },
        {
          id: 13,
          uniqueCode: '',
        },
        {
          id: 14,
          uniqueCode: '',
        },
        {
          id: 15,
          uniqueCode: '',
        },
      ],
    };
  },
  computed: {
    ...mapGetters({
      gameLog: 'campaign/getGameLog',
      isLoadingSubmitAttendance: 'campaign/getIsLoadingSubmitAttendance',
    }),
    missionList() {
      if (this.gameLog?.missions) {
        const uniqueCode = this.gameLog?.uniqueCode || '';
        const missionFilter = this.gameLog?.missions.filter(
          (item) => item.id > 10 && item.id < 16
        );
        const missionList = missionFilter.map((item) =>
          item.id === 15 ? { ...item, uniqueCode: uniqueCode } : item
        );
        console.log('missionList', missionList);

        return missionList;
      }
      return this.defaultMissionList;
    },
    isLoggedIn() {
      return this.$cookies.get('ATS');
    },
  },
  methods: {
    ...mapActions({
      attendLive: 'campaign/attendLive',
    }),
    onClickAttendLive() {
      if (!this.isLoggedIn) {
        this.$alert.show({
          status: 'error',
          title: 'Harap Login',
          message: 'Silakan login untuk melakukan absensi live undian.',
        });
        this.goToLoginPage();
        return;
      }
      this.attendLive();
    },
    goToLoginPage() {
      this.$router.push({
        path: '/login',
        query: { redirect: this.$route.fullPath },
      });
    },
    onClickCopy(value) {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(value).then(
          () => {
            this.$alert.show({
              status: 'success',
              message: `Kode undian berhasil disalin`,
            });
          },
          (err) => console.log(err)
        );
      } else {
        this.fallbackCopyText(name, value);
      }
    },
  },
};
</script>
<style scoped>
@media (max-width: 767px) {
  .bg__image {
    background-image: linear-gradient(to bottom, #152929, #162828);
  }
}
@media (min-width: 768px) {
  .bg__image {
    background-image: linear-gradient(to bottom, #014949 0%, #144747 100%);
  }
}
</style>
