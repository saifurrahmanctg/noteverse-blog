"use client";

import { useState, useMemo } from "react";
import PostCard from "./PostCard";

export default function PostsGrid({ posts }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  // Get unique categories for filter dropdown
  const categories = useMemo(() => {
    const cats = posts.map((p) => p.category).filter(Boolean);
    return ["All", ...new Set(cats)];
  }, [posts]);

  // Filtered posts based on search term and category
  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesCategory =
        categoryFilter === "All" || post.category === categoryFilter;
      const matchesSearch =
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (post.shortDescription &&
          post.shortDescription
            .toLowerCase()
            .includes(searchTerm.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [posts, searchTerm, categoryFilter]);

  return (
    <div className="max-w-6xl mx-auto my-8">
      <h1 className="text-3xl font-bold mb-1 text-center">All Posts</h1>
      <p className="text-sm text-center text-muted-foreground mb-6">
        Browse all the posts on NoteVerse 🚀
      </p>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-4 my-10">
        <input
          type="text"
          placeholder="Search posts..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="input input-bordered w-full sm:w-1/2"
        />
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="select select-bordered w-full sm:w-1/2"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* If No Posts */}
      {filteredPosts.length === 0 && (
        <div className="text-center py-20 opacity-70">
          <h2 className="text-xl font-semibold">No posts found</h2>
          <p className="text-sm text-muted-foreground">
            Try adjusting your search or filters.
          </p>
        </div>
      )}

      {/* Posts Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPosts.map((post) => (
          <PostCard key={post._id} post={post} />
        ))}
      </div>
    </div>
  );
}
