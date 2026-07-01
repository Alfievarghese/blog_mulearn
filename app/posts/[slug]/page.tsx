import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowIcon } from "../../components/icons";
import { getPostBySlug, posts } from "../../data/posts";

type PostPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return { title: "Post not found | Blackline Blog" };
  }

  return {
    title: `${post.title} | Blackline Blog`,
    description: post.dek,
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#eaf3f2] px-5 py-6 text-[#101014] sm:px-8 lg:px-10">
      <div className="paper-grain" />
      <article className="relative z-10 mx-auto max-w-5xl">
        <nav className="mb-10 flex items-center justify-between border-b border-[#101014]/20 pb-4">
          <Link href="/" className="focus-ring font-ui text-xs font-black uppercase tracking-[0.16em]">
            Blackline Blog
          </Link>
          <Link href="/#archive" className="focus-ring inline-flex items-center gap-2 border border-[#101014] bg-white px-3 py-2 font-ui text-xs font-black uppercase tracking-[0.12em] shadow-[3px_3px_0_#101014]">
            Back to archive <ArrowIcon className="h-4 w-4 rotate-180" />
          </Link>
        </nav>

        <header className="border border-[#101014] bg-[#fffdf7] p-5 shadow-[8px_8px_0_#101014] sm:p-8">
          <div className="mb-6 flex flex-wrap gap-3 font-ui text-xs font-black uppercase tracking-[0.14em] text-[#4d4d55]">
            <span className="border border-[#101014] bg-[#c7ff4a] px-2 py-1">{post.category}</span>
            <span>{post.author}</span>
            <span>{post.date}</span>
            <span>{post.readTime}</span>
          </div>
          <h1 className="font-display text-5xl font-black leading-[0.92] sm:text-7xl">{post.title}</h1>
          <p className="mt-6 max-w-3xl text-xl leading-8 text-[#34343a]">{post.dek}</p>
        </header>

        <div className="grid gap-8 py-10 lg:grid-cols-[220px_minmax(0,1fr)]">
          <aside className="h-fit border border-[#101014] bg-[#101014] p-4 text-white shadow-[5px_5px_0_#ff6b4a]">
            <p className="font-ui text-xs font-black uppercase tracking-[0.16em] text-[#c7ff4a]">Article route</p>
            <p className="mt-4 break-words font-ui text-sm font-semibold">/posts/{post.slug}</p>
          </aside>

          <div className="space-y-6 text-lg leading-9 text-[#24242a]">
            {post.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </article>
    </main>
  );
}
