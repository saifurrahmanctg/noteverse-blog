import Link from "next/link";
import { notFound } from "next/navigation";
import PostActions from "@/components/PostActions";
import AuthGuard from "@/components/AuthGuard";

// Fetch a single post
async function fetchPost(id) {
  if (!id) return null;

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/posts/${id}`, {
      method: "GET",
      cache: "no-store", // always fresh
    });

    if (!res.ok) {
      console.error("Fetch failed:", res.status);
      return null;
    }

    const data = await res.json();
    return data;
  } catch (err) {
    console.error("Fetch error:", err);
    return null;
  }
}

export default async function PostDetails({ params }) {
  const { id } = await params;

  if (!id) {
    notFound();
  }

  const post = await fetchPost(id);

  if (!post) {
    notFound();
  }

  const date = post.date
    ? new Date(post.date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "Unknown date";

  return (
    <AuthGuard>
      <div className="max-w-4xl mx-auto py-10 px-4">
        {/* Back Button */}
        <Link
          href="/posts"
          className="text-sm text-primary hover:underline mb-4 inline-block"
        >
          ← Back to All Posts
        </Link>

        {/* Post Image */}
        {post.image ? (
          <div className="mb-6 overflow-hidden rounded-xl shadow-md">
            <img
              src={post.image}
              alt={post.title || "Post Image"}
              className="w-full h-80 object-cover"
            />
          </div>
        ) : (
          <div className="mb-6 rounded-xl bg-gray-200 h-60 flex items-center justify-center text-gray-500">
            No Image Available
          </div>
        )}

        {/* Title */}
        <h1 className="text-4xl font-bold mb-3">{post.title}</h1>

        {/* Metadata */}
        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
          <span>
            By <span className="font-medium">{post.author || "Unknown"}</span>
          </span>

          <span>• {date}</span>

          {post.readTime && <span>• {post.readTime}</span>}

          {post.category && <span>• Category: {post.category}</span>}
        </div>

        {/* Short Description */}
        {post.shortDescription && (
          <p className="text-lg text-muted-foreground mb-6">
            {post.shortDescription}
          </p>
        )}

        {/* Full Description */}
        {post.fullDescription ? (
          <div className="prose prose-lg max-w-full mb-6 whitespace-pre-line">
            {post.fullDescription}
          </div>
        ) : (
          <p className="text-muted-foreground">
            No full description available.
          </p>
        )}

        {/* Action Buttons */}
        <PostActions postId={post._id} authorEmail={post.authorEmail} />
      </div>
    </AuthGuard>
  );
}
