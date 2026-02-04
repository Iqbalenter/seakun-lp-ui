<template>
  <div
    class="-mt-[150px] md:-mt-[20px] xl:-mt-[70px] relative pb-[220px] md:pb-[200px] lg:pb-[250px] xl:pb-[265px] bg-[#FFF8EA]"
  >
    <div class="container">
      <h3
        class="font-semibold text-base md:text-[20px] lg:text-2xl xl:text-[32px] leading-6 md:leading-7 lg:leading-8 xl:leading-[44px] text-center tracking-normal md:max-w-[600px] lg:max-w-[800px] xl:max-w-[1031px] mx-auto"
      >
        Seakun tercatat secara resmi sebagai pionir platform patungan layanan
        digital pertama di Indonesia
      </h3>
      <div
        class="mt-5 md:mt-10 xl:mt-[60px] flex flex-col md:flex-row gap-5 md:gap-7 md:justify-center"
      >
        <section
          v-for="item in copyrightData"
          :key="item.name"
          class="w-full md:max-w-[350px] lg:max-w-[410px] xl:max-w-[520px] bg-[#B9E8DE] md:bg-[#6BE3CA] rounded-xl xl:rounded-2xl py-3 px-[10px] md:p-2 xl:p-[9px] relative"
        >
          <img
            :src="imgSrc(item.name)"
            alt="logo-cerificate"
            class="w-full h-auto"
          />
          <!-- Btn  For Desktop -->
          <div
            class="hidden md:block absolute bottom-[25px] left-[25px] xl:bottom-[30px] xl:left-[34px]"
          >
            <a :href="item.link" target="_blank" rel="noopener noreferrer">
              <Button
                variant="primary"
                class="w-fit h-9 lg:h-10 xl:h-11 font-semibold text-sm px-4 lg:px-5 btn__shadow"
              >
                <div class="!flex justify-center !items-center gap-2">
                  <p class="textsm xl:text-base">Lihat Detail</p>
                  <IconArrow />
                </div>
              </Button>
            </a>
          </div>

          <!-- Btn For Mobile -->
          <div class="mt-3 md:hidden">
            <a :href="item.link" target="_blank" rel="noopener noreferrer">
              <Button
                variant="primary"
                class="w-full h-10 font-semibold text-sm"
              >
                <div class="!flex justify-center !items-center gap-2">
                  <p class="text-sm">Lihat Detail</p>
                  <IconArrow />
                </div>
              </Button>
            </a>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<script>
import Button from '~/components/atoms/Button.vue';
import IconArrow from '../../icons/Arrow.vue';
export default {
  components: {
    Button,
    IconArrow,
  },
  data() {
    return {
      copyrightData: [
        {
          name: 'logo',
          link:
            'https://pdki-indonesia.dgip.go.id/link/495054323032323036303035397c74726164656d61726b',
        },
        {
          name: 'website',
          link:
            'https://pdki-indonesia.dgip.go.id/link/45433030323032353033363239397c636f70797269676874',
        },
      ],
    };
  },
  methods: {
    imgSrc(name) {
      return `/images/copyright/${name}-certificate.webp`;
    },
  },
};
</script>
<style scoped>
.btn__shadow {
  box-shadow: 4px 0px 15px #08a08180;
}
</style>
