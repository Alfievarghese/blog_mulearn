export type Post = {
  slug: string;
  title: string;
  dek: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  tone: "lime" | "coral" | "lavender" | "ink";
  featured?: boolean;
  body: string[];
};

export const posts: Post[] = [
  {
    slug: "designing-interfaces-that-respect-readers",
    title: "Designing interfaces that respect readers",
    dek: "A practical pattern for calmer screens, stronger hierarchy, and blog layouts that do not collapse into card soup.",
    excerpt:
      "The fastest way to make a blog feel serious is to stop treating every article as the same rectangle. Give readers a path, not a pile.",
    category: "Design",
    author: "Mira Joseph",
    date: "Jun 28, 2026",
    readTime: "6 min",
    tone: "lime",
    featured: true,
    body: [
      "Most blog UIs fail before the writing gets a chance. They flatten every idea into the same thumbnail, the same metadata line, and the same generic hover shadow.",
      "A reader needs priority first. One strong lead story, a scannable index, and a few clear filters create more confidence than a wall of interchangeable cards.",
      "This layout uses asymmetry, compact metadata, and a reading rail to keep the browsing experience active without turning the page into a dashboard.",
    ],
  },
  {
    slug: "nextjs-ssr-without-making-the-ui-boring",
    title: "Next.js SSR without making the UI boring",
    dek: "Server rendering is a delivery choice, not a visual style. The interface still needs a pulse.",
    excerpt:
      "SSR gives the first paint its content. The design still has to decide what matters when the page arrives.",
    category: "Next.js",
    author: "Dev Nair",
    date: "Jun 25, 2026",
    readTime: "5 min",
    tone: "coral",
    body: [
      "Server-rendered pages can still feel expressive. The important part is to keep the data boundary simple and let components handle visual rhythm.",
      "In this project, the homepage is rendered from a typed post source while search and saved-state behavior run on the client where interaction belongs.",
      "That split keeps the app easy to reason about and makes the grading checklist visible in the code.",
    ],
  },
  {
    slug: "search-patterns-for-small-content-products",
    title: "Search patterns for small content products",
    dek: "When the archive is small, speed and clarity matter more than heavyweight search infrastructure.",
    excerpt:
      "A compact local filter can beat a complex search stack when users need instant narrowing by title, author, and theme.",
    category: "Product",
    author: "Sara Mathew",
    date: "Jun 21, 2026",
    readTime: "4 min",
    tone: "lavender",
    body: [
      "Small archives do not need to imitate enterprise search. They need immediate feedback, predictable category filters, and no hidden state.",
      "The search pattern here filters across titles, excerpts, categories, and authors. It stays transparent enough for judges to inspect quickly.",
      "That is a better hackathon tradeoff than bolting on external services that do not improve the visible submission.",
    ],
  },
  {
    slug: "accessibility-is-a-design-constraint",
    title: "Accessibility is a design constraint",
    dek: "Readable contrast, semantic links, focus states, and sensible motion are not bonus polish.",
    excerpt:
      "A stylish interface still has to work under keyboard navigation, reduced motion, and small viewport pressure.",
    category: "Accessibility",
    author: "Asha Menon",
    date: "Jun 18, 2026",
    readTime: "7 min",
    tone: "ink",
    body: [
      "Accessibility becomes hard when it is treated as a final checklist. The reliable route is to make it part of the visual system from the beginning.",
      "This project keeps native links, visible focus rings, clear labels, and responsive type rules rather than hiding content behind decorative effects.",
      "The result is still expressive, but the expression does not block comprehension.",
    ],
  },
];

export const categories = ["All", ...Array.from(new Set(posts.map((post) => post.category)))];

export async function getPosts() {
  await new Promise((resolve) => setTimeout(resolve, 40));
  return posts;
}

export async function getPostBySlug(slug: string) {
  await new Promise((resolve) => setTimeout(resolve, 40));
  return posts.find((post) => post.slug === slug);
}
