import Link from "next/link";

export default function PostCard({ post }) {
  const date = post.date
    ? new Date(post.date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "Unknown date";

  return (
    <article className="group bg-base-100 rounded-xl shadow-sm border border-base-200 overflow-hidden hover:shadow-xl hover:border-primary/40 transition-all duration-300">
      {/* Image */}
      <div className="overflow-hidden h-48">
        <img
          src={post.image || "/placeholder.png"}
          alt={post.title}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Title */}
        <h3 className="font-semibold text-lg group-hover:text-primary transition-colors line-clamp-1">
          {post.title}
        </h3>

        {/* Description */}
        <p className="text-sm mt-2 text-muted-foreground line-clamp-2">
          {post.shortDescription || "No description available."}
        </p>

        {/* Meta */}
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xs text-muted-foreground">
            {post.author || "Unknown"} • {date}
          </span>

          <Link
            href={`/posts/${post._id}`}
            className="btn btn-primary btn-sm rounded-full"
          >
            Read
          </Link>
        </div>
      </div>
    </article>
  );
}
