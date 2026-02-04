export default defineNuxtPlugin(() => {
  if (process.env.NODE_ENV !== "production") {
    return;
  }
  if (process.client) {
    if (!document.querySelector("script[src*='adsbygoogle']")) {
      const script = document.createElement("script");
      script.setAttribute("async", "");
      script.src =
        "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js";
      script.setAttribute("data-ad-client", "ca-pub-8383289434465091");
      document.head.appendChild(script);
    }
  }
});
