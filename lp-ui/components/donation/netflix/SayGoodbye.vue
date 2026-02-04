<template>
  <div class="relative -mt-10 md:mt-0 md:bg-none bg-white rounded-t-[30px]">
    <!-- <div
      class="absolute md:hidden left-2 right-2 -top-5 bg-white h-5 rounded-t-[30px]"
    /> -->
    <div class="text-main container pt-8 lg:pt-12">
      <h5
        class="font-semibold text-[20px] lg:text-2xl text-center md:text-left"
      >
        Halo Kak <span class="capitalize">{{ name }}</span>
      </h5>

      <p>
        Terima kasih atas kesetiaan kakak sebagai pelanggan Seakun sejak
        {{ subscribedSince }}. Tidak terasa kakak sudah menggunakan Seakun
        selama {{ subscriptionDuration }}. Kami sangat mengapresiasi dan
        menghargai dukungan kakak selama ini.
      </p>
      <p>
        Di tahun 2024 ini, adalah tahun yang terberat sepanjang perjalanan
        Seakun berdiri. Mulai dari akun Whatsapp yang berkali-kali terblokir dan
        beberapa provider yang memutus layanan premiumnya tanpa sebab dan
        menyebabkan kami merugi hingga ratusan juta rupiah. Puncaknya terjadi di
        Agustus 2024 dan November 2024. Pada bulan Agustus 2024, ada sekitar 969 Grup Patungan Spotify dan 4845 pengguna yang
        merasakan pengalaman yang kurang menyenangkan karena pemutusan layanan
        premium sepihak dari Spotify tanpa alasan yg jelas. Di momen ini kami
        berhasil bertahan walau harus merugi hingga 250 juta rupiah.
      </p>
      <p>
        Pada bulan November 2024, ternyata momen paling berat kedua yang
        harus kami hadapi. Beberapa solusi sudah diupayakan. Hingga akhirnya
        kami harus mengambil keputusan untuk berhenti menyediakan layanan
        patungan Netflix di Seakun. Ada 1084 Grup Patungan Netflix dan 3672
        pengguna yang merasakan pengalaman yang sangat tidak menyenangkan karena
        pemberhentian layanan premium sepihak oleh Netflix tanpa sebab. Total
        kerugian kami mencapai 470 juta rupiah.
      </p>
      <p>
        Total kerugian yang kami terima benar-benar menempatkan kami pada posisi
        yg sangat sulit. Ditambah selama bertahun-tahun ini kami beroperasi
        tanpa investor. Untuk itu pada kesempatan ini kami ingin mengucapkan
        terimakasih yang sebesar-besarnya telah menjadi bagian dari kami selama
        {{ subscriptionDuration }}.
      </p>
      <p class="!mt-0">
        Kami juga meminta maaf jika selama {{ subscriptionDuration }}, kakak
        merasakan pengalaman yang kurang menyenangkan selama menggunakan
        platform Seakun.
      </p>
      <p>
        Sangat disayangkan, ternyata kita sampai diujung jalan yang kita semua
        tak pernah menginginkannya.
      </p>
      <p>Dengan berat hati kami ucapkan:</p>
      <p class="!mt-0 font-semibold">
        Kami izin pamit dan undur diri. Kami berhenti menyediakan layanan
        patungan Netflix di Seakun.
      </p>
      <p>
        Dikarenakan kondisi yang sulit ini, kami belum dapat pastikan apakah
        kami masih sanggup menyediakan layanan patungan untuk provider selain
        Netflix. Tapi kami akan berusaha sekuat mungkin agar layanan patungan
        lainnya tak terganggu.
      </p>
      <p>
        Kak <span class="capitalize">{{ name }}</span
        >, yuk bantu kami agar kami mampu bangkit kembali, dengan cara ikut
        patungan donasi bersama Sekawan lainnya. Dukungan kakak sangat berarti
        untuk kami.
      </p>
    </div>
  </div>
</template>

<script>
import moment from 'moment';
import 'moment/locale/id';
export default {
  computed: {
    name() {
      const { name } = this.$route.query;
      return name;
    },
    subscribedSince() {
      const { date } = this.$route.query;
      if (date) {
        const formatDate = Number(date);
        return moment(Number(formatDate) * 1000)
          .locale('id')
          .format('D MMMM YYYY');
      }
      return '';
    },
    subscriptionDuration() {
      const { date } = this.$route.query;
      if (date) {
        const formatDate = Number(date);
        const now = moment();

        const years = now.diff(moment(formatDate * 1000), 'years');
        const months = now.diff(
          moment(formatDate * 1000).add(years, 'years'),
          'months'
        );
        const days = now.diff(
          moment(formatDate * 1000)
            .add(years, 'years')
            .add(months, 'months'),
          'days'
        );

        let result = '';
        if (years > 0) result += `${years} tahun`;
        if (months > 0) result += `${months} bulan`;

        if (years === 0 && months === 0) result = `${days} hari`;
        return result;
      }
      return '';
    },
  },
};
</script>
<style scoped>
p {
  font-size: 12px;
  margin-top: 12px;
  line-height: 24px;
  text-align: justify;
}
@media (min-width: 768px) {
  p {
    font-size: 14px;
    margin-top: 14px;
    line-height: 26px;
  }
}
@media (min-width: 1024px) {
  p {
    font-size: 16px;
    margin-top: 16px;
    line-height: 26px;
  }
}
</style>