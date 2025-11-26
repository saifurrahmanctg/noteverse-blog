"use client";

import { useAuth } from "../../context/AuthProvider";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

export default function AddPostPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  const [form, setForm] = useState({
    title: "",
    shortDescription: "",
    fullDescription: "",
    image: "",
    category: "General",
    readTime: "5 min",
  });

  const [submitting, setSubmitting] = useState(false);

  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  // Redirect if not logged in
  useEffect(() => {
    if (!loading && !user) router.push("/login");
  }, [user, loading, router]);

  // Handle Input Change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await axios.post(`${API_URL}/posts`, {
        title: form.title,
        shortDescription: form.shortDescription,
        fullDescription: form.fullDescription,
        image: form.image,
        category: form.category,
        readTime: form.readTime,

        // required for backend
        authorId: user.uid,
        author: user.displayName || user.email,
        authorEmail: user.email,

        date: new Date(),
      });

      await Swal.fire({
        icon: "success",
        title: "Post Added!",
        text: "Your blog post has been published.",
      });

      router.push("/my-posts");
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Failed to Add Post",
        text: err.response?.data?.error || err.message,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-1">Create New Blog Post</h1>
      <p className="text-sm text-muted-foreground mb-6">
        Share your thoughts with the world
      </p>

      <form
        onSubmit={handleSubmit}
        className="p-6 rounded-xl bg-base-200/50 border shadow-sm space-y-4"
      >
        {/* Title */}
        <div>
          <label className="label">
            <span className="label-text font-semibold">Title</span>
          </label>
          <input
            required
            name="title"
            value={form.title}
            onChange={handleChange}
            className="input input-bordered w-full"
            placeholder="Enter post title"
          />
        </div>

        {/* Short Description */}
        <div>
          <label className="label">
            <span className="label-text font-semibold">Short Description</span>
          </label>
          <input
            required
            name="shortDescription"
            value={form.shortDescription}
            onChange={handleChange}
            className="input input-bordered w-full"
            placeholder="Short summary (shows on cards)"
          />
        </div>

        {/* Full Description */}
        <div>
          <label className="label">
            <span className="label-text font-semibold">Full Description</span>
          </label>
          <textarea
            required
            name="fullDescription"
            value={form.fullDescription}
            onChange={handleChange}
            className="textarea textarea-bordered w-full h-40"
            placeholder="Write your full blog content here..."
          />
        </div>

        {/* Image URL */}
        <div>
          <label className="label">
            <span className="label-text font-semibold">Image URL</span>
          </label>
          <input
            name="image"
            value={form.image}
            onChange={handleChange}
            className="input input-bordered w-full"
            placeholder="Paste image URL (optional)"
          />
        </div>

        {/* Category & Read Time */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label">
              <span className="label-text font-semibold">Category</span>
            </label>
            <input
              name="category"
              value={form.category}
              onChange={handleChange}
              className="input input-bordered w-full"
              placeholder="Tech, Travel, Lifestyle..."
            />
          </div>

          <div>
            <label className="label">
              <span className="label-text font-semibold">Read Time</span>
            </label>
            <input
              name="readTime"
              value={form.readTime}
              onChange={handleChange}
              className="input input-bordered w-full"
              placeholder="5 min, 8 min, etc."
            />
          </div>
        </div>

        {/* Submit Button */}
        <button disabled={submitting} className="btn btn-primary w-full mt-3">
          {submitting ? "Publishing..." : "Publish Post"}
        </button>
      </form>
    </div>
  );
}
