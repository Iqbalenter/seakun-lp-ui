<template>
  <div class="bg-gradient-to-b from-[#200647] to-[#4E0FAD]">
    <div id="product-background-sekurban" class="container-sekurban-new">
      <div
        class="flex flex-col md:flex-row gap-5 md:gap-[84px] pt-10 items-center justify-between"
      >
        <!-- Text Section -->
        <div
          class="w-full md:w-1/2 order-1 md:order-2 flex flex-col items-start text-left"
        >
          <!-- "Latar Belakang" center di mobile, kiri di desktop -->
          <div class="w-full flex justify-center md:justify-start">
            <div
              class="text-xs md:text-sm font-bold bg-white/20 text-white py-1 md:py-1.5 px-2 md:px-3 inline-block rounded-lg"
            >
              Latar Belakang
            </div>
          </div>

          <!-- Judul, center di mobile, kiri di desktop -->
          <h1
            class="text-xl md:text-2xl lg:text-3xl text-white font-bold mt-2 mb-1 md:mb-3 w-full text-center md:text-left"
          >
            Program Patungan Kurban
          </h1>

          <!-- Paragraph -->
          <p class="text-xs text-white md:text-sm font-normal leading-[22px]">
            <span class="font-bold">Seakun</span> dan
            <span class="font-bold">Kitabisa</span> berkolaborasi dalam membantu
            ibadah kurban. Kurban merupakan salah satu ibadah penting dalam
            Islam, namun tak semua mampu melaksanakannya. Maka dari itu, program
            ini bertujuan untuk:
          </p>

          <!-- Points -->
          <div class="flex flex-col gap-3 mt-3 w-full">
            <div
              v-for="(point, id) in points"
              :key="id"
              class="flex gap-3 items-center"
            >
              <div
                class="bg-[#00BA88] text-[11px] md:text-sm font-bold px-[7px] md:px-2.5 py-[2px] md:py-1 rounded-full flex items-center justify-center"
              >
                {{ id + 1 }}
              </div>
              <p
                class="text-xs md:text-sm font-normal leading-[15.62px] md:leading-[18px] text-left text-white"
              >
                {{ point.desc }}
              </p>
            </div>
          </div>
        </div>

        <!-- Image Section -->
        <div class="w-full md:w-1/2 flex justify-center order-2 md:order-1">
          <img
            src="/images/sekurban-new/product-image.webp"
            width="500px"
            class="w-full h-auto max-w-[500px]"
          />
        </div>
      </div>
    </div>
    <img
      class="hidden md:block md:h-auto"
      src="/images/sekurban-new/desktop-unta.webp"
      alt="background"
    />
    <img
      class="md:hidden md:h-auto"
      src="/images/sekurban-new/mobile-unta.webp"
      alt="background"
    />
  </div>
</template>

<script>
export default {
  data() {
    return {
      points: [
        {
          desc:
            'Mempermudah umat Islam yang ingin berkurban dengan memberikan biaya kurban yang murah dan terjangkau.',
        },
        {
          desc:
            'Membantu anak muda di Indonesia dalam rangka belajar untuk menunaikan ibadah kurban.',
        },
        {
          desc:
            'Berbagi kebahagiaan untuk dapat merasakan indahnya berkurban ke sesama.',
        },
      ],
    };
  },
};
</script>

<style>
.bg-opacity {
  background: rgba(134, 208, 193, 0.1);
}
</style>
