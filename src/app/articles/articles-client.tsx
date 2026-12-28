"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { Article } from "@/lib/scraped-articles";

const PULSE_PREVIEW = 4;
const ARTICLE_PREVIEW = 12;

const isPulse = (a: Article) => a.category === "Funding Pulse";
const newestFirst = (a: Article, b: Article) => (b.date || "").localeCompare(a.date || "");
const formatDate = (d?: string) =>
  d ? new Date(d).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }) : "";
const hasImage = (a: Article) => !!a.image && !a.image.includes("fallback.svg") && !a.image.includes("media.licdn.com");

function ArticleCard({ post }: { post: Article }) {
  return (
    <Link href={`/articles/${post.slug}`} className="block group h-full">
      <article className="glass h-full rounded-2xl overflow-hidden flex flex-col transition-all duration-300 relative group-hover:border-cyan-400/30">
        <div className="p-8 flex-grow flex flex-col relative z-20">
          {hasImage(post) ? (
            <div className="w-full h-48 mb-6 rounded-xl overflow-hidden relative border border-white/5 shrink-0 bg-black/20">
              <img src={post.image} alt="" loading="lazy" className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" />
            </div>
          ) : (
            <div className="w-full h-48 mb-6 rounded-xl border border-white/5 shrink-0 bg-gradient-to-br from-[#223A71] to-[#3567B4] flex items-center justify-center p-6 text-center">
              <span className="text-lg font-semibold text-white">{post.category}</span>
            </div>
          )}
          <div className="text-xs uppercase tracking-widest text-cyan-600 dark:text-cyan-300 font-semibold">{post.category}</div>
          {post.date && <time dateTime={post.date} className="mt-2 mb-3 text-sm text-muted">{formatDate(post.date)}</time>}
          <h3 className="text-xl font-semibold text-foreground group-hover:text-cyan-300 transition-colors duration-300 mb-3">{post.title}</h3>
          <p className="text-muted text-sm flex-grow opacity-90 leading-relaxed line-clamp-4">{post.excerpt.replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").trim()}</p>
          <div className="mt-6 pt-4 border-t border-black/5 dark:border-white/5 text-cyan-600 dark:text-cyan-300 font-semibold text-sm flex items-center gap-2">
            Read article <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
          </div>
        </div>
      </article>
    </Link>
  );
}

const gridClass = "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8";
const moreClass = "mt-8 btn-ghost rounded-full border border-glass-border px-5 py-2.5";
const headingClass = "text-3xl md:text-4xl font-semibold text-foreground";

export function ArticlesClient({ items, categories, playbooks }: { items: Article[]; categories: string[]; playbooks: ReactNode }) {
  const [category, setCategory] = useState<string>("all");
  const [q, setQ] = useState<string>("");
  const [allPulse, setAllPulse] = useState(false);
  const [allArticles, setAllArticles] = useState(false);

  const sorted = useMemo(
    () => items.filter((i) => i.slug !== "weekly-funding-digest-aug-17-21-2026").sort(newestFirst),
    [items],
  );
  const pulse = useMemo(() => sorted.filter(isPulse), [sorted]);
  const others = useMemo(() => {
    const s = q.trim().toLowerCase();
    // A search covers every article, including Funding Pulse.
    return sorted.filter((a) => {
      if (!s && category === "all" && isPulse(a)) return false;
      if (category !== "all" && a.category !== category) return false;
      return !s || a.title.toLowerCase().includes(s) || a.excerpt.toLowerCase().includes(s);
    });
  }, [sorted, category, q]);

  const filtering = category !== "all" || q.trim() !== "";
  const shownPulse = allPulse ? pulse : pulse.slice(0, PULSE_PREVIEW);
  const shownArticles = filtering || allArticles ? others : others.slice(0, ARTICLE_PREVIEW);

  return (
    <div className="relative z-10">
      <nav aria-label="Article sections" className="flex flex-wrap justify-center gap-3 mb-16">
        <a href="#funding-pulse" className="btn-ghost rounded-full border border-glass-border px-5 py-2.5">Funding Pulse</a>
        <a href="#playbooks" className="btn-ghost rounded-full border border-glass-border px-5 py-2.5">Playbooks</a>
        <a href="#all-articles" className="btn-ghost rounded-full border border-glass-border px-5 py-2.5">All other articles</a>
      </nav>

      <section id="funding-pulse" className="scroll-mt-28 mb-20">
        <h2 className={headingClass}>Funding Pulse</h2>
        <p className="mt-3 mb-8 text-muted">Our weekly grant and policy outlook, newest first.</p>
        <div className={gridClass}>
          {shownPulse.map((post) => <ArticleCard key={post.slug} post={post} />)}
        </div>
        {!allPulse && pulse.length > PULSE_PREVIEW && (
          <button type="button" onClick={() => setAllPulse(true)} className={moreClass}>Show all {pulse.length} Funding Pulse articles</button>
        )}
      </section>

      <section id="playbooks" className="scroll-mt-28 mb-20">
        <h2 className={headingClass}>Playbooks</h2>
        <p className="mt-3 mb-8 text-muted">In-depth funding guides from our practice teams.</p>
        {playbooks}
      </section>

      <section id="all-articles" className="scroll-mt-28">
        <h2 className={headingClass}>Articles</h2>
        <p className="mt-3 mb-8 text-muted">Funding strategy and policy analysis, newest first.</p>
        <div className="glass rounded-2xl p-5 grid gap-3 md:grid-cols-[1.5fr_1fr]">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search all articles..."
            aria-label="Search all articles"
            className="rounded-full bg-black/5 dark:bg-white/5 border border-glass-border px-4 py-2.5 text-sm text-foreground placeholder:text-muted outline-none focus:border-cyan-400/50"
          />
          <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Filter by topic" className="rounded-full bg-black/5 dark:bg-white/5 border border-glass-border px-4 py-2.5 text-sm text-foreground outline-none focus:border-cyan-400/50">
            <option value="all" className="bg-background text-foreground">All topics</option>
            {categories.map((c) => <option key={c} value={c} className="bg-background text-foreground">{c}</option>)}
          </select>
        </div>
        <div className="mt-4 text-xs text-muted mb-8">
          Showing <span className="text-foreground font-medium">{shownArticles.length}</span> of {others.length} articles
        </div>
        <div className={gridClass}>
          {shownArticles.map((post) => <ArticleCard key={post.slug} post={post} />)}
        </div>
        {shownArticles.length < others.length && (
          <button type="button" onClick={() => setAllArticles(true)} className={moreClass}>Show all {others.length} articles</button>
        )}
        {others.length === 0 && (
          <div className="mt-8 glass rounded-2xl p-10 text-center text-muted">
            No articles match those filters. <button type="button" onClick={() => { setCategory("all"); setQ(""); }} className="text-cyan-300 underline">Reset</button>
          </div>
        )}
      </section>
    </div>
  );
}
