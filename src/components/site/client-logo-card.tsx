import type { Client } from "@/data/clients";

export function ClientLogoCard({ client }: { client: Client }) {
  if (!client.image) {
    return (
      <div className="h-40 rounded-2xl border border-glass-border bg-gradient-to-br from-[#223A71]/[0.04] to-[#3567B4]/[0.12] dark:from-white/5 dark:to-white/10 p-5 flex items-center justify-center text-center">
        <span className="font-display text-base md:text-lg font-semibold leading-snug text-[#223A71] dark:text-white break-words [overflow-wrap:anywhere]">
          {client.name}
        </span>
      </div>
    );
  }
  return (
    <div className="h-40 rounded-2xl border border-glass-border overflow-hidden flex flex-col">
      <div className={`flex-1 min-h-0 flex items-center justify-center px-5 py-4 ${client.darkTile ? "bg-[#223A71]" : "bg-white"}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={client.image} alt={`${client.name} logo`} loading="lazy" className="max-h-full max-w-full object-contain" />
      </div>
      <div className="px-3 py-2 text-center text-xs font-semibold text-foreground leading-tight glass">{client.name}</div>
    </div>
  );
}
