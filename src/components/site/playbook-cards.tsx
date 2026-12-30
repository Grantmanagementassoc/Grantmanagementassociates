import Link from "next/link";
import { BookOpen } from "lucide-react";
import { playbooks } from "@/lib/playbooks";

export function PlaybookCards() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {playbooks.map((p) => (
        <Link key={p.href} href={p.href} prefetch={false} target={p.pdf ? "_blank" : undefined} className="group">
          <article className="glass h-full rounded-2xl p-8 flex flex-col transition-colors group-hover:border-cyan-400/30">
            <BookOpen className="h-8 w-8 text-cyan-500 dark:text-cyan-300" aria-hidden />
            <div className="mt-5 text-xs uppercase tracking-widest font-semibold text-cyan-600 dark:text-cyan-300">{p.practice}</div>
            <h3 className="mt-3 text-xl font-semibold text-foreground">{p.title}</h3>
            <p className="mt-3 text-sm text-muted leading-relaxed flex-grow">{p.description}</p>
            <div className="mt-6 pt-4 border-t border-black/5 dark:border-white/5 flex flex-wrap justify-between gap-x-4 gap-y-2 text-sm">
              <span className="text-muted">{p.pages} pages · {p.edition}</span>
              <span className="font-semibold text-cyan-600 dark:text-cyan-300 whitespace-nowrap">{p.pdf ? "Open the PDF" : "Get the playbook"} →</span>
            </div>
          </article>
        </Link>
      ))}
    </div>
  );
}
