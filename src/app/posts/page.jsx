import PostsGrid from "@/components/PostsGrid";

async function fetchPosts() {
  try {
    const res = await fetch(process.env.NEXT_PUBLIC_API_URL + "/posts", {
      cache: "no-store", // ensures fresh posts
    });

    if (!res.ok) {
      throw new Error("Failed to load posts");
    }

    return res.json();
  } catch (error) {
    console.error("FETCH ERROR:", error);
    return [];
  }
}

export default async function Posts() {
  const posts = await fetchPosts();

  return <PostsGrid posts={posts} />;
}
