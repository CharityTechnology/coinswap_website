export const siteConfig = {
  name: "Coinswap",
  tagline: "Swap. Save. Grow.",
  nav: [
    { label: "Home", href: "/" },
    { label: "Features", href: "#features" },
    { label: "Security", href: "#security" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Contact", href: "#contact" },
  ],
  footer: {
    description: "Swap, save and grow with a fast, secure crypto-to-naira platform.",
    legal: [
      { label: "Terms of use", href: "#" },
      { label: "Privacy policy", href: "#" },
    ],
    notice: "Crypto prices can change quickly. Only trade what you can afford to lose.",
  },
  social: [
    { id: "instagram", label: "Instagram", href: "https://instagram.com/coinswap" },
    { id: "x", label: "X", href: "https://x.com/coinswap" },
    { id: "facebook", label: "Facebook", href: "https://facebook.com/coinswap" },
    { id: "telegram", label: "Telegram", href: "https://t.me/coinswap" },
  ],
  app: {
    appStore: "https://apps.apple.com/app/coinswap/id0000000000",
    playStore: "https://play.google.com/store/apps/details?id=com.coinswap.app",
  },
} as const;