<template>
  <ClientOnly>
    <div ref="adContainer" class="flex justify-center items-center">
      <ins
        :ref="(el) => (adRef = el)"
        class="adsbygoogle block w-full bg-slate-200"
        :class="styleAds"
        style="display: block"
        data-ad-client="ca-pub-8383289434465091"
        :data-ad-slot="slotAds"
      ></ins>
    </div>
  </ClientOnly>
</template>
<script setup>
import { onMounted, defineProps, nextTick, ref } from "vue";

const props = defineProps({
  styleAds: {
    type: String,
    default: "h-[150px] md:h-[300px]",
  },
  slotAds: {
    type: String,
    required: true,
  },
});

const adRef = ref(null);
const adLoaded = ref(false);

onMounted(() => {
  if (process.client) {
    ensureAdSenseLoaded();
  }
});

const ensureAdSenseLoaded = async () => {
  if (process.env.NODE_ENV !== "production" || !process.client) {
    return;
  }

  if (!window.adsbygoogle) {
    loadAdSenseScript();
  } else {
    await nextTick();
    loadAdSense();
  }
};

const loadAdSense = async () => {
  await nextTick();

  if (!adRef.value) {
    return;
  }

  if (adLoaded.value) {
    return;
  }

  setTimeout(() => {
    if (window.adsbygoogle) {
      window.adsbygoogle.push({});
      adLoaded.value = true;
    }
  }, 300);
};

const loadAdSenseScript = () => {
  if (!process.client) return;
  if (
    !document.querySelector(
      'script[src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]'
    )
  ) {
    const script = document.createElement("script");
    script.src =
      "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js";
    script.async = true;
    script.onload = () => {
      loadAdSense();
    };

    document.head.appendChild(script);
  } else {
    loadAdSense();
  }
};
</script>
