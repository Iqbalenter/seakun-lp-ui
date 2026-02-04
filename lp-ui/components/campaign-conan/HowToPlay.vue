<template>
  <div
    class="bg__image pt-[72px] lg:pt-[100px] pb-12 md:pb-20 lg:pb-[100px] text-white"
    id="how-to-play"
  >
    <div class="container-sekurban-new">
      <header class="text-center">
        <p
          class="font-semibold text-[20px] md:text-[24px] lg:text-[28px] leading-7 md:leading-9 lg:leading-10 xl:leading-[44px]"
        >
          Cara Bermain
        </p>
        <p class="text-sm md:text-base lg:text-lg leading-6 mt-1 lg:mt-2">
          Berikut ini cara bermain yang harus kamu tahu untuk menemukan
          keberadaan Minsea.
        </p>
      </header>
      <div class="md:bg-[#081A1C] rounded-[20px] md:p-8 lg:p-10 mt-6 md:mt-10">
        <div class="space-y-2">
          <section
            v-for="(item, index) in list"
            :key="index"
            class="flex gap-3"
          >
            <div
              class="w-6 h-6 flex justify-center items-center bg-primary text-white rounded-full"
            >
              <p class="w-6 h-6 text-center font-bold">{{ index + 1 }}</p>
            </div>
            <div v-html="item.html" />
          </section>
        </div>
        <div class="mt-6 lg:mt-10">
          <header class="flex items-center gap-3">
            <div
              class="w-5 h-5 bg-primary rounded-full flex justify-center items-center"
            >
              <div class="w-[14px] h-[14px] bg-[#24CFAC] rounded-full" />
            </div>
            <p class="text-sm font-semibold">Rincian Hadiah per Misi:</p>
          </header>
          <div
            class="mt-2 font-semibold text-sm lg:text-base grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4"
          >
            <!-- File 1 -->
            <section class="bg-[#0B3A40] rounded-[10px] p-4">
              <p>File 1 — Misi Jejak Digital</p>

              <div class="mt-1 space-y-[2px]">
                <section class="flex gap-2">
                  <div
                    class="min-w-1 min-h-1 h-1 w-1 rounded-full bg-white mt-2"
                  />
                  <p>
                    5 kode undian TWS
                    <span class="!font-normal">untuk</span>
                    5 Pemenang
                  </p>
                </section>
              </div>
            </section>
            <!-- File 2 -->

            <section class="bg-[#0B3A40] rounded-[10px] p-4 md:order-3">
              <p>File 2 — Misi Bukti Awal</p>

              <div class="mt-1 space-y-[2px]">
                <section class="flex gap-2">
                  <div
                    class="min-w-1 min-h-1 h-1 w-1 rounded-full bg-white mt-2"
                  />
                  <p>
                    5 kode undian Smartband
                    <span class="font-normal">untuk</span> 5 pemenang
                  </p>
                </section>
              </div>
            </section>

            <!-- File 3 -->
            <section class="bg-[#0B3A40] rounded-[10px] p-4 md:order-5">
              <p>File 3 — Misi Anggota Rahasia</p>

              <div class="mt-1 space-y-[2px]">
                <section class="flex gap-2">
                  <div
                    class="min-w-1 min-h-1 h-1 w-1 rounded-full bg-white mt-2"
                  />
                  <p>
                    Kode undian Rp1.000.000
                    <span class="font-normal">untuk</span> 1 pemenang
                  </p>
                </section>
              </div>
            </section>

            <!-- File 4 -->
            <section class="bg-[#0B3A40] rounded-[10px] p-4 md:order-2">
              <p>File 4 — Misi Siaran Terbuka</p>

              <div class="mt-1 space-y-[2px]">
                <section class="flex gap-2">
                  <div
                    class="min-w-1 min-h-1 h-1 w-1 rounded-full bg-white mt-2"
                  />
                  <p>
                    Kode undian Rp1.500.000
                    <span class="font-normal">untuk</span> 1 pemenang
                  </p>
                </section>
              </div>
            </section>
            <!-- File 5 -->
            <section class="bg-[#0B3A40] rounded-[10px] p-4 md:order-3">
              <p>File 5 — Misi Flexing Hemat</p>

              <div class="mt-1 space-y-[2px]">
                <section class="flex gap-2">
                  <div
                    class="min-w-1 min-h-1 h-1 w-1 rounded-full bg-white mt-2"
                  />
                  <p>
                    Kode undian Tablet
                    <span class="font-normal">untuk</span> 3 pemenang
                  </p>
                </section>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      list: [
        {
          html: `<p>Peserta <span class="font-semibold">wajib login ke website <a href="https://www.seakun.id" target="_blank" class="text-[#07E7F7] ">seakun.id</a></span> untuk mengikuti permainan.</p>`,
        },
        {
          html: `<p>Periode permainan berlangsung dari tanggal <span class="font-semibold">26 Agustus</span> hingga <span class="font-semibold">10 September 2025</span>.</p>`,
        },
        {
          html: `<p>Game terdiri dari <span class="font-semibold">5 misi</span>, yang <span class="font-semibold">masing-masing memiliki hadiah</span>.</p>`,
        },
        {
          html: `<p>Jika peserta <span class="font-semibold">berhasil menyelesaikan minimal 4 dari 5 misi</span>, maka akan mendapatkan <span class="font-semibold">nomor undian</span> untuk <span class="font-semibold">Grand Prize senilai total Rp6.000.000!</span></p>`,
        },
        {
          html: `<p>Hadiah langsung secara acak mulai dari Rp50.000 untuk detektif yang berhasil menyelesaikan Misi 4.</p>`,
        },
        {
          html: ` <div><span class="font-semibold"
            >Pengumuman hadiah utama (Misi 1, Misi 3, dan Grand Prize) </span
          > akan disampaikan pada
          <span class="font-semibold"
            >Acara Puncak: Konferensi Detektif Nasional</span
          > yang diselenggarakan pada:<div class="font-semibold">
            <p class="ml-6">📅 Jumat, 12 September 2025</p>
            <p class="ml-6">⏰ Pukul 13.30 – 15.30 WIB</p>
            <p class="ml-6">📍 Live di TikTok <a
            href="https://www.tiktok.com/@seakun.id"
            target="_blank"
            rel="noopener noreferrer"
            class="text-[#07E7F7]"
          >@seakun.id</a></p>
             <p class="ml-6">🎁 <span class="font-normal">Tersedia</span> hadiah tambahan
              <span class="font-normal"> khusus untuk</span> penonton live!
            </p></div></div>`,
        },
      ],
    };
  },
};
</script>
<style scoped>
@media (max-width: 767px) {
  .bg__image {
    background-image: linear-gradient(to bottom, #0a3333, #2d6d6d);
  }
}
@media (min-width: 768px) {
  .bg__image {
    background-image: linear-gradient(to bottom, #0a3333, #2d6d6d);
  }
}
</style>
