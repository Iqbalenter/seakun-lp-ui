<template>
  <div class="flex justify-center items-center">
    <ins
      class="adsbygoogle block w-full  bg-slate-200"
      :class="styleAds"
      style="display: block"
      data-ad-client="ca-pub-8383289434465091"
      :data-ad-slot="slotAds"
    ></ins>
  </div>
</template>

<script>
export default {
props: {
  styleAds: {
    type: String,
    default: "h-[150px] md:h-[300px]",
  },
  slotAds: {
    type: String,
    required: true,
  },
},
mounted() {
  if (process.client) {
    this.loadAdSenseScript();
    this.loadAdSense();
  }
},
methods: {
  loadAdSenseScript() {
    if (!document.querySelector('script[src*="pagead2.googlesyndication.com"]')) {
      const script = document.createElement("script");
      script.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js";
      script.async = true;
      document.head.appendChild(script);
      console.log("AdSense script added dynamically.");
    }
  },
  loadAdSense() {
    if (typeof window !== "undefined" && window.adsbygoogle) {
      setTimeout(() => {
        try {
          window.adsbygoogle.push({});
          console.log("AdSense Loaded Successfully");
        } catch (e) {
          console.error("AdSense Error:", e);
        }
      }, 5000);
    }
  },
},
};
</script>
