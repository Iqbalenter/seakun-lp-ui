<template>
  <div class="text-sm lg:text-base ml-8">
    <div class="mt-2 md:mt-3 lg:mt-4 space-y-2 md:space-y-3">
      <section
        v-for="(item, index) in provisionsInformation"
        :key="index"
        class="bg-[#0B3439] rounded-lg p-3"
      >
        <p class="text-white font-semibold leading-[22px]">{{ item.title }}</p>
        <div class="mt-1 space-y-1 leading-5 lg:leading-[22px]">
          <div
            v-for="(child, childIdx) in item.child"
            :key="childIdx"
            class="flex gap-2"
          >
            <img
              src="/images/campaign/mission/checked.svg"
              alt="checked"
              class="w-[14px] h-[14px] min-w-[14px] min-h-[14px] lg:w-5 lg:h-5 lg:min-h-5 lg:min-w-5 mt-1 lg:mt-0"
            />
            <div v-html="child.name" />
          </div>
        </div>
      </section>
    </div>
    <div class="bg-[#0B3439] rounded-lg p-3 mt-2">
      <p class="leading-5 lg:leading-[22px]">
        Lihat contoh video testimoni
        <a
          href="https://bit.ly/contohvideoseakun"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span class="font-semibold text-[#07E7F7]">di sini.</span>
        </a>
      </p>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      provisionsInformation: [
        {
          title: 'Durasi Video',
          child: [
            {
              name: 'Maksimal: 1 menit',
            },
            {
              name: 'Minimal: 30 detik',
            },
          ],
        },
        {
          title: 'Format dan Teknik',
          child: [
            {
              name:
                'Format vertikal (9:16) — (format IG Story, TikTok, dan Reels)',
            },
            {
              name:
                'Pencahayaan cukup — usahakan ambil video di tempat terang atau hadap ke jendela',
            },
            {
              name:
                'Audio jelas — hindari tempat berisik. Kalau bisa, pakai mic atau suara direkam langsung dari HP tanpa noise',
            },
            {
              name:
                'Gunakan kamera dengan kualitas minimal HD (720p) untuk memastikan tampilan gambar yang jelas dan tajam',
            },
            {
              name:
                'Background rapi/casual aesthetic — bisa di kamar, meja kerja, atau tempat nongkrong favorit kamu',
            },
          ],
        },
        {
          title: 'Poin yang harus disampaikan',
          child: [
            {
              name: 'Siapa kamu dan pakai Seakun untuk apa?',
            },
            {
              name: 'Apa manfaat paling kerasa selama menggunakan Seakun?',
            },
            {
              name: 'Kenapa kamu rekomendasiin Seakun ke orang lain?',
            },
            {
              name: `<p>Opsional tambahan: <br/>
                    - Cerita lucu/unik saat menggunakan Seakun<br/>
                    - Testimoni fitur tertentu (reminder, support, grup langganan)<br/>
                    - Sudah punya Aplikasi yang bisa di download Android/IoS<br/>
                    - Harapan ke Seakun di ulang tahun ke-5</p>`,
            },
          ],
        },
      ],
    };
  },
};
</script>