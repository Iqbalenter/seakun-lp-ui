<template>
  <div class="message__wrapper -mt-[45px] md:-mt-3 xl:-mt-6 2xl:-mt-7 bg-white">
    <div class="container bg-white">
      <p
        class="text-center md:text-left text-black font-semibold text-[20px] md:text-[24px] leading-6 md:leading-[28px] pt-[10px] md:pt-[15px] lg:pt-[28px]"
      >
        Halo Kak
        <span class="capitalize" v-if="name">
          {{ name }}
        </span>
      </p>
      <div
        class="text-justify space-y-3 md:space-y-[22px] lg:space-y-[26px] mt-2 text-xs md:text-sm lg:text-base leading-[22px] md:leading-[26px]"
      >
        <p>
          Terima kasih atas kesetiaan kakak sebagai pelanggan Seakun<span
            v-if="subscribedSince"
          >
            sejak {{ subscribedSince }}</span
          >.
          <span v-if="subscriptionDuration">
            Tidak terasa kakak sudah menggunakan Seakun selama
            {{ subscriptionDuration }}.</span
          >
          Kami sangat mengapresiasi dan menghargai dukungan kakak selama ini.
        </p>
        <p>
          Pada tahun 2024, Seakun menghadapi tantangan besar, termasuk
          pemblokiran akun WhatsApp dan pemutusan layanan premium secara sepihak
          oleh dua provider utama tanpa penjelasan apapun, yang mengakibatkan
          kerugian mencapai ratusan juta rupiah dan berdampak pada ribuan
          pengguna. Kerugian besar dan kendala yang terjadi menempatkan kami
          pada posisi yang sulit dan sangat menggangu kestabilan operasional
          kami.
        </p>
        <p>
          Meski begitu, kami tetap berkomitmen untuk bertahan dan memberikan
          layanan terbaik untuk sekawan semua.
        </p>
        <p>
          Kami mengucapkan terima kasih atas kepercayaan dan dukungan kakak
          selama ini. Kami juga meminta maaf jika ada pengalaman kurang
          menyenangkan selama menggunakan layanan Seakun.
        </p>
        <p>
          Untuk terus bertahan, kami mengajak semua sekawan untuk menunjukkan
          dukungan dan kebanggaan terhadap Seakun dengan membeli merchandise
          resmi Seakun. Setiap dukungan dari sekawan sangat berarti dan membantu
          kami melewati masa sulit ini, sekaligus memperkuat rasa bangga kita
          dalam berkontribusi menciptakan komunitas patungan paling terpercaya
          dan aman di Indonesia.
        </p>
        <p>
          Terima kasih atas kebersamaan dan kepercayaan kakak. Bersama, kita
          akan terus berusaha menjaga layanan ini tetap ada untuk sekawan semua.
        </p>
      </div>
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
.message__wrapper {
  position: relative;
}
.message__wrapper::after {
  content: '';
  position: absolute;
  top: -20px;
  right: 0;
  left: 0;
  height: 20px;
  background-color: white;
  border-top-right-radius: 30px;
  border-top-left-radius: 30px;
}
</style>
