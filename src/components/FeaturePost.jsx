// app/posts/page.jsx
import PostCard from "@/components/PostCard";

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

  const featurePost = [...posts]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 6);

  return (
    <div className="max-w-6xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-6 text-center">Featured Posts</h1>
      <p className="text-sm text-center text-muted-foreground mb-6">
        Browse the latest posts on NoteVerse 🚀
      </p>

      {/* If No Posts */}
      {featurePost.length === 0 && (
        <div className="text-center py-20 opacity-70">
          <h2 className="text-xl font-semibold">No posts found</h2>
          <p className="text-sm text-muted-foreground">
            Create your first post to get started.
          </p>
        </div>
      )}

      {/* Posts Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {featurePost.map((post) => (
          <PostCard key={post._id} post={post} />
        ))}
      </div>
    </div>
  );
}
