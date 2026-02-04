<template>
  <div
    class="bg__image pt-[52px] md:pb-[100px] lg:pb-[150px] xl:pb-[284px] text-white relative"
    id="term-and-conditions"
  >
    <div class="container-sekurban-new">
      <header class="text-center">
        <p
          class="font-semibold text-[20px] md:text-[24px] lg:text-[28px] leading-7 md:leading-9 lg:leading-10 xl:leading-[44px]"
        >
          Syarat dan Ketentuan
        </p>
        <p class="text-sm md:text-base lg:text-lg leading-6 mt-1 lg:mt-2">
          Berikut ini syarat dan ketentuan yang harus kamu ikuti untuk menemukan
          keberadaan Minsea.
        </p>
      </header>
      <div
        class="space-y-3 md:space-y-4 text-sm lg:text-base mt-6 md:mt-8 lg:mt-10 md:bg-[#081A1C] md:rounded-[20px] md:p-8 lg:p-10 relative xl:z-20"
      >
        <section
          v-for="(item, index) in termAndConditions"
          :key="index"
          class="flex gap-3"
        >
          <div class="w-6 h-6 bg-primary text-white font-bold rounded-full">
            <p class="w-6 h-6 text-center flex justify-center items-center">
              {{ index + 1 }}
            </p>
          </div>
          <div v-html="parseRichText(item.value)" />
        </section>
      </div>
    </div>
    <img
      src="/images/campaign/term-and-conditions/detective-mobile.webp"
      alt="detective"
      class="w-full mt-9 sm:hidden"
      loading="lazy"
    />
    <img
      src="/images/campaign/term-and-conditions/detective.webp"
      alt="detective"
      class="w-full hidden sm:block md:absolute bottom-0"
      loading="lazy"
    />
  </div>
</template>

<script>
export default {
  data() {
    return {
      termAndConditions: [
        {
          value:
            '*Program ini berlangsung* dari tanggal *26 Agustus* hingga *10 September 2025.*',
        },
        {
          value:
            '*Pemain* dalam campaign *FILE #005: KASUS PENCULIKAN MINSEA* berkesempatan *memenangkan berbagai hadiah, selama kuota masih tersedia.*',
        },
        {
          value:
            '*Dengan mengikuti program ini,* peserta dianggap telah membaca, memahami, dan menyetujui seluruh *Syarat & Ketentuan yang berlaku.*',
        },
        {
          value:
            '*Materi testimoni* yang dikirimkan peserta menjadi *hak milik Seakun* dan *dapat digunakan untuk keperluan promosi atau publikasi tanpa batas waktu.*',
        },
        {
          value:
            '*Seluruh unggahan di media sosial* merupakan *tanggung jawab penuh peserta,* termasuk isi konten dan kepatuhan terhadap ketentuan platform yang digunakan.',
        },
        {
          value:
            '*Seakun berhak mendiskualifikasi peserta* dan *memblokir akses terhadap aktivitas dalam program ini apabila ditemukan kecurangan* seperti penggunaan plug-in, peretasan, sabotase, atau tindakan lain yang melanggar ketentuan.',
        },
        {
          value:
            '*Seakun bertanggung jawab penuh* dalam menangani *proses klaim hadiah.*',
        },
        {
          value:
            '*Seakun berhak* untuk *mengubah, menunda, atau menghentikan program FILE #005: KASUS PENCULIKAN MINSEA sewaktu-waktu tanpa pemberitahuan sebelumnya.* Jika terdapat *perbedaan antara materi promosi dan dokumen ini, maka Syarat & Ketentuan ini yang berlaku.*',
        },

        {
          value:
            '*Seakun tidak bertanggung jawab atas klaim hadiah yang tidak dilakukan oleh pemenang sesuai tenggat waktu yang telah ditentukan.* Jika *terdapat kendala*, peserta dapat menghubungi *CP Seakun* wa.me/6285774642738.',
        },
        {
          value:
            '*Untuk hadiah berupa barang, pemenang wajib mengirimkan video unboxing tanpa edit dari paket yang masih tersegel. Untuk hadiah berupa uang tunai, pemenang harus mengirimkan foto diri bersama hadiah sebagai verifikasi data.*',
        },
      ],
    };
  },
  methods: {
    parseRichText(text) {
      // Bold: *teks*
      let parsed = text.replace(
        /\*([^*]+)\*/g,
        '<span class="font-semibold">$1</span>'
      );

      // Link: wa.me/... atau http(s)://... — dengan titik biru tapi di luar tag <a>
      parsed = parsed.replace(
        /(https?:\/\/[^\s.,!?]+|wa\.me\/[^\s.,!?]+)([.,!?]?)/g,
        (match, link, punctuation) => {
          const displayPunctuation = punctuation
            ? `<span class="text-[#07E7F7] font-semibold">${punctuation}</span>`
            : '';
          return `<a href="https://${link.replace(
            /^https?:\/\//,
            ''
          )}" class="text-[#07E7F7] font-semibold" target="_blank" rel="noopener noreferrer">${link}</a>${displayPunctuation}`;
        }
      );

      return parsed;
    },
  },
};
</script>
<style scoped>
@media (max-width: 767px) {
  .bg__image {
    background-image: linear-gradient(to bottom, #2d6c6c, #0c4444);
  }
}
@media (min-width: 768px) {
  .bg__image {
    background-image: linear-gradient(to bottom, #2b6969, #213b3b);
  }
}
</style>
