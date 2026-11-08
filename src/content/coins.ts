export type CoinCategory = "stablecoin" | "major" | "altcoin";

export type Coin = {
  symbol: string;
  name: string;
  network: string;
  color: string;
  category: CoinCategory;
};

export const coins: Coin[] = [
  { symbol: "USDC", name: "USD Coin", network: "4 networks", color: "#2775ca", category: "stablecoin" },
  { symbol: "USDT", name: "Tether", network: "5 networks", color: "#26a17b", category: "stablecoin" },
  { symbol: "BTC", name: "Bitcoin", network: "BTC", color: "#f7931a", category: "major" },
  { symbol: "ETH", name: "Ethereum", network: "ERC20", color: "#627eea", category: "major" },
  { symbol: "SOL", name: "Solana", network: "Solana", color: "#14b87a", category: "major" },
  { symbol: "BNB", name: "BNB", network: "BEP20", color: "#f3ba2f", category: "altcoin" },
  { symbol: "TRX", name: "Tron", network: "TRC20", color: "#ef0027", category: "altcoin" },
];

export const coinTabs = [
  { id: "all", label: "Popular" },
  { id: "stablecoin", label: "Stablecoins" },
  { id: "major", label: "Majors" },
  { id: "altcoin", label: "Altcoins" },
] as const;

export const explorer = {
  eyebrow: "Supported assets",
  title: "Swap crypto like Bitcoin, USDT and many more",
} as const;