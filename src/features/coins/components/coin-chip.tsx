import type { Coin } from "@/content/coins";

export function CoinChip({ coin }: { coin: Coin }) {
  return (
    <div className="border-primary/10 flex items-center gap-3 rounded-2xl border bg-white p-4 shadow-sm">
      <span
        aria-hidden="true"
        className="flex size-11 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
        style={{ backgroundColor: coin.color }}
      >
        {coin.symbol.slice(0, 3)}
      </span>
      <div className="min-w-0">
        <p className="text-secondary truncate text-sm font-semibold">
          {coin.name} <span className="text-muted">{coin.symbol}</span>
        </p>
        <p className="text-muted text-xs">{coin.network}</p>
      </div>
    </div>
  );
}
