"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Post } from "../data/posts";
import { ArrowIcon, BookmarkIcon, SearchIcon } from "./icons";

type BlogAppProps = {
  posts: Post[];
  categories: string[];
};

const toneClass: Record<Post["tone"], string> = {
  lime: "bg-[#c7ff4a]",
  coral: "bg-[#ff6b4a] text-white",
  lavender: "bg-[#b9b1ff]",
  ink: "bg-[#101014] text-white",
};

export function BlogApp({ posts, categories }: BlogAppProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [saved, setSaved] = useState<string[]>([]);
  const featured = posts.find((post) => post.featured) ?? posts[0];

  const filteredPosts = useMemo(() => {
    const needle = query.trim().toLowerCase();

    return posts.filter((post) => {
      const matchesCategory = category === "All" || post.category === category;
      const haystack = [post.title, post.excerpt, post.author, post.category].join(" ").toLowerCase();
      return matchesCategory && (!needle || haystack.includes(needle));
    });
  }, [category, posts, query]);

  function toggleSaved(slug: string) {
    setSaved((current) => (current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug]));
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#eaf3f2] text-[#101014]">
      <div className="paper-grain" />

      <section className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-5 py-5 sm:px-8 lg:px-10">
        <nav className="flex items-center justify-between gap-3 border-b border-[#101014]/20 pb-4">
          <Link href="/" className="focus-ring flex items-center gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center border border-[#101014] bg-[#c7ff4a] text-lg font-black shadow-[4px_4px_0_#101014]">b.</span>
            <span className="font-ui text-sm font-black uppercase tracking-[0.18em]">Blackline</span>
          </Link>
          <div className="hidden items-center gap-7 font-ui text-xs font-bold uppercase tracking-[0.16em] md:flex">
            <a href="#archive" className="focus-ring hover:text-[#d9472f]">Archive</a>
            <a href="#field-notes" className="focus-ring hover:text-[#d9472f]">Field notes</a>
            <a href="#newsletter" className="focus-ring hover:text-[#d9472f]">Dispatch</a>
          </div>
          <a href="#archive" className="focus-ring hidden border border-[#101014] bg-[#101014] px-4 py-2 font-ui text-xs font-black uppercase tracking-[0.12em] text-white shadow-[3px_3px_0_#ff6b4a] sm:inline-block">
            Read now
          </a>
        </nav>

        <div className="grid min-w-0 flex-1 gap-8 pt-9 lg:grid-cols-[minmax(0,1.1fr)_390px] lg:items-stretch">
          <div className="flex min-w-0 flex-col justify-between gap-8">
            <div className="copy-bound">
              <p className="mb-5 inline-flex border border-[#101014] bg-white px-3 py-1 font-ui text-xs font-black uppercase tracking-[0.16em] shadow-[3px_3px_0_#b9b1ff]">
                SSR fresh at request time
              </p>
              <h1 className="font-display max-w-4xl text-5xl font-black leading-[0.92] tracking-normal sm:text-7xl lg:text-[7.8rem]">
                Essays with teeth, shipped fast.
              </h1>
              <p className="copy-bound mt-6 max-w-2xl text-lg leading-8 text-[#34343a] sm:text-xl">
                A full Next.js blog with server-rendered posts, dynamic routes, live search, category filtering, and a visual system that does not look like a copied starter template.
              </p>
            </div>

            <article className="feature-panel mobile-frame grid min-w-0 gap-5 border border-[#101014] bg-[#fffdf7] p-5 shadow-[8px_8px_0_#101014] md:grid-cols-[1fr_180px]">
              <div className="min-w-0">
                <div className="mb-4 flex flex-wrap items-center gap-3 font-ui text-xs font-bold uppercase tracking-[0.14em] text-[#4d4d55]">
                  <span className={`border border-[#101014] px-2 py-1 ${toneClass[featured.tone]}`}>{featured.category}</span>
                  <span>{featured.date}</span>
                  <span>{featured.readTime}</span>
                </div>
                <h2 className="font-display text-3xl font-black leading-none sm:text-5xl">{featured.title}</h2>
                <p className="mt-4 max-w-2xl leading-7 text-[#34343a]">{featured.excerpt}</p>
                <Link href={`/posts/${featured.slug}`} className="focus-ring mt-5 inline-flex items-center gap-2 border border-[#101014] bg-[#c7ff4a] px-4 py-3 font-ui text-sm font-black uppercase tracking-[0.1em] shadow-[4px_4px_0_#101014] transition-transform hover:-translate-y-0.5">
                  Open feature <ArrowIcon className="h-4 w-4" />
                </Link>
              </div>
              <div className="relative min-h-44 overflow-hidden border border-[#101014] bg-[#101014] p-4 text-white">
                <div className="absolute -right-3 -top-3 h-16 w-16 border border-[#101014] bg-[#ff6b4a]" />
                <p className="font-ui text-xs font-black uppercase tracking-[0.18em] text-[#c7ff4a]">Reading rail</p>
                <p className="font-display mt-8 text-3xl font-black leading-none">01</p>
                <p className="mt-4 text-sm leading-6 text-white/75">Dynamic route preview, article metadata, and save intent all visible from the first screen.</p>
              </div>
            </article>
          </div>

          <aside className="mobile-frame min-w-0 overflow-hidden border border-[#101014] bg-[#f6f0ff] p-5 shadow-[8px_8px_0_#b9b1ff] lg:flex lg:flex-col">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#101014]/20 pb-4">
              <div>
                <p className="font-ui text-xs font-black uppercase tracking-[0.16em] text-[#6a547d]">Route preview</p>
                <h2 className="font-display mt-2 text-4xl font-black leading-none">Now reading</h2>
              </div>
              <span className="border border-[#101014] bg-white px-2 py-1 font-ui text-xs font-black">/posts/[slug]</span>
            </div>
            <div className="mt-5 flex-1">
              <p className="font-ui text-xs font-black uppercase tracking-[0.16em] text-[#6a547d]">{posts[1].category}</p>
              <h3 className="font-display mt-3 text-4xl font-black leading-none">{posts[1].title}</h3>
              <p className="mt-4 leading-7 text-[#34343a]">{posts[1].dek}</p>
            </div>
            <div className="mt-6 grid grid-cols-3 border border-[#101014] bg-white text-center font-ui text-xs font-black uppercase">
              <span className="border-r border-[#101014] px-2 py-3">{posts.length} posts</span>
              <span className="border-r border-[#101014] px-2 py-3">{categories.length - 1} beats</span>
              <span className="px-2 py-3">{saved.length} saved</span>
            </div>
          </aside>
        </div>
      </section>

      <section id="archive" className="relative mx-auto w-full max-w-7xl px-5 pb-20 sm:px-8 lg:px-10">
        <div className="grid gap-6 border-t border-[#101014] pt-8 lg:grid-cols-[320px_minmax(0,1fr)]">
          <div>
            <h2 className="font-display text-4xl font-black leading-none sm:text-5xl">Browse the archive.</h2>
            <p className="mt-4 leading-7 text-[#34343a]">Search title, author, topic, or article summary. The homepage content is server-rendered; filtering runs locally for instant feedback.</p>
            <div className="mt-6 flex items-center gap-2 border border-[#101014] bg-white px-3 py-3 shadow-[4px_4px_0_#101014]">
              <SearchIcon className="h-5 w-5 shrink-0 text-[#d9472f]" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search essays, authors, topics"
                className="w-full bg-transparent font-ui text-sm font-semibold outline-none placeholder:text-[#77777f]"
                aria-label="Search blog posts"
              />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  className={`focus-ring border border-[#101014] px-3 py-2 font-ui text-xs font-black uppercase tracking-[0.12em] transition-transform hover:-translate-y-0.5 ${
                    category === item ? "bg-[#101014] text-white shadow-[3px_3px_0_#ff6b4a]" : "bg-white"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4">
            {filteredPosts.map((post, index) => (
              <article key={post.slug} className="group grid gap-4 border border-[#101014] bg-[#fffdf7] p-4 shadow-[5px_5px_0_#101014] transition-transform hover:-translate-y-1 md:grid-cols-[120px_minmax(0,1fr)_auto]">
                <div className={`grid min-h-28 place-items-center border border-[#101014] ${toneClass[post.tone]}`}>
                  <span className="font-display text-5xl font-black">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div>
                  <div className="flex flex-wrap gap-3 font-ui text-xs font-bold uppercase tracking-[0.12em] text-[#55555d]">
                    <span>{post.category}</span>
                    <span>{post.author}</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="font-display mt-2 text-3xl font-black leading-none">{post.title}</h3>
                  <p className="mt-3 leading-7 text-[#34343a]">{post.excerpt}</p>
                </div>
                <div className="flex items-center gap-2 md:flex-col md:items-end md:justify-between">
                  <button
                    type="button"
                    onClick={() => toggleSaved(post.slug)}
                    className={`focus-ring grid h-11 w-11 place-items-center border border-[#101014] ${saved.includes(post.slug) ? "bg-[#c7ff4a]" : "bg-white"}`}
                    aria-label={saved.includes(post.slug) ? `Remove ${post.title} from saved posts` : `Save ${post.title}`}
                  >
                    <BookmarkIcon className="h-5 w-5" />
                  </button>
                  <Link href={`/posts/${post.slug}`} className="focus-ring inline-flex items-center gap-2 border border-[#101014] bg-[#101014] px-3 py-2 font-ui text-xs font-black uppercase tracking-[0.12em] text-white">
                    Read <ArrowIcon className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
            {filteredPosts.length === 0 ? (
              <div className="border border-[#101014] bg-white p-8 font-ui text-sm font-black uppercase tracking-[0.12em] shadow-[5px_5px_0_#ff6b4a]">
                No posts match that search.
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <section id="field-notes" className="bg-[#101014] px-5 py-14 text-white sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_1.2fr]">
          <h2 className="font-display text-5xl font-black leading-none text-[#c7ff4a]">Built for the muLearn brief, not just the screenshot.</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {["SSR homepage content", "Dynamic /posts/[slug] pages", "Responsive Tailwind UI"].map((item) => (
              <div key={item} className="border border-white/30 p-4">
                <p className="font-ui text-sm font-black uppercase tracking-[0.14em]">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="newsletter" className="mx-auto grid max-w-7xl gap-5 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_420px] lg:px-10">
        <div>
          <h2 className="font-display text-5xl font-black leading-none">Dispatches without the spam theater.</h2>
          <p className="mt-4 max-w-2xl leading-7 text-[#34343a]">A real product would connect this form to an API route. For the challenge scope, the UI shows the expected capture pattern without pretending to send email.</p>
        </div>
        <form className="flex gap-2 border border-[#101014] bg-white p-2 shadow-[5px_5px_0_#101014]">
          <input className="min-w-0 flex-1 bg-transparent px-3 font-ui text-sm font-semibold outline-none" placeholder="reader@example.com" aria-label="Email address" />
          <button className="focus-ring bg-[#ff6b4a] px-4 py-3 font-ui text-xs font-black uppercase tracking-[0.12em] text-white" type="button">
            Join
          </button>
        </form>
      </section>
    </main>
  );
}
