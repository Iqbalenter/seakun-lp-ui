<template>
  <div class="w-full overflow-x-auto overscroll-auto hide-scrollbar">
    <div
      class="flex gap-4 w-full overflow-x-auto overscroll-auto hide-scrollbar"
      id="tweet-container"
    >
      <!-- <div
          v-if="loading"
          class="bg-white w-[250px] h-[310px] lg:h-[336px] rounded-xl shimmer-card"
        ></div> -->

      <div
        v-for="(item, index) in testimonies"
        :key="index"
        class="min-h-[310px] min-w-[250px] relative"
      >
        <!-- data-theme="light" -->
        <blockquote
          class="twitter-tweet"
          data-lang="id"
          data-cards="hidden"
          tw-align-center
          data-conversation="none"
          hide_thread="true"
          data-dnt="true"
          data-theme="dark"
        >
          <a :href="item.source" />
        </blockquote>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  head() {
    return {
      script: [
        {
          type: 'text/javascript',
          src: 'https://platform.twitter.com/widgets.js',
          async: true,
          defer: true,
          charset: 'utf-8',
        },
      ],
    };
  },
  props: {
    data: {
      type: Array,
      default: () => [],
    },
  },

  computed: {
    testimonies() {
      if (this.data) {
        return this.data.sort((a, b) => {
          return a.sequence - b.sequence;
        });
      }
      return [];
    },
  },
  data() {
    return {
      loading: true,
    };
  },
  mounted() {
    if (typeof window.twttr !== 'undefined') {
      this.loadTweet();
    } else {
      window.addEventListener('load', this.loadTweet);
    }
  },
  methods: {
    loadTweet() {
      // Use the widgets.load() method to load the tweet
      const twitterBlockquote = document.querySelector(
        'blockquote.twitter-tweet'
      );

      // If a tweet is found, load and update the state
      if (twitterBlockquote) {
        window.twttr.widgets.load(twitterBlockquote).then(() => {
          this.loading = false; // Hide shimmer when tweet is loaded
        });
      }
    },
  },
};
</script>

<style>
#tweet-container {
  scroll-behavior: smooth;
}

@keyframes shimmer {
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
}

.shimmer-card {
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0.1) 25%,
    rgba(255, 255, 255, 0.3) 50%,
    rgba(255, 255, 255, 0.1) 75%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
}
</style>
