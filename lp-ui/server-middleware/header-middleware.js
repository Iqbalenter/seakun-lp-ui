// server-middleware/x-frame-options.js
export default function (req, res, next) {
  const cspDirectives = [
    "default-src 'self'",
    "script-src 'self' 'unsafe-eval' https://connect.facebook.net/en_US/fbevents.js 'unsafe-inline' https://platform.twitter.com/widgets.js https://analytics.tiktok.com/i18n/pixel/events.js https://analytics.tiktok.com/i18n/pixel/  https://platform.twitter.com/js/tweet.d7aeb21a88e025d2ea5f5431a103f586.js https://www.google-analytics.com/analytics.js https://www.googletagmanager.com/gtag/js https://googleads.g.doubleclick.net/pagead https://googleads.g.doubleclick.net/pagead/viewthroughconversion/",
    "script-src-elem 'self' https://platform.twitter.com/widgets.js;",
    "style-src 'self' https://fonts.googleapis.com https://cdnjs.cloudflare.com 'unsafe-inline'",
    "img-src 'self' blob: https://www.google.com/pagead https://storage.googleapis.com https://www.google.com/pagead/1p-user-list/ https://www.google.co.id/pagead/1p-user-list/ data:; ",
    "connect-src 'self' https://syndication.twitter.com/i/jot/embeds https://connect.facebook.net/en_US/fbevents.js https://analytics.tiktok.com/i18n/pixel/events.js https://analytics.tiktok.com/i18n/pixel/ https://analytics.tiktok.com/api/v2/pixel https://analytics.tiktok.com/api/v2/pixel/act  https://api-staging.seakun.id https://api.seakun.id https://script.google.com http://script.google.com  https://script.googleusercontent.com http://script.googleusercontent.com https://www.google-analytics.com/g/collect https://www.google.com/ccm/collect",
    "font-src 'self' https://fonts.googleapis.com https://cdnjs.cloudflare.com https://fonts.gstatic.com",
    "object-src 'self'",
    "media-src 'self'",
    "frame-src 'self' https://platform.twitter.com/ https://syndication.twitter.com/i/jot/embeds https://lottie.host/ https://td.doubleclick.net/ https://www.google.com/",
  ].join('; ');

  res.setHeader('X-Frame-Options', 'SAMEORIGIN');

  next();
}
