import { BlogApp } from "./components/blog-app";
import { categories, getPosts } from "./data/posts";

export default async function Home() {
  const posts = await getPosts();

  return <BlogApp posts={posts} categories={categories} />;
}
