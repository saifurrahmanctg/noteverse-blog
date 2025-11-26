"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthProvider";
import Swal from "sweetalert2";

export default function PostActions({ postId, authorEmail }) {
  const router = useRouter();
  const { user } = useAuth();
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  const [postData, setPostData] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState({
    title: "",
    shortDescription: "",
    fullDescription: "",
    image: "",
    category: "",
    readTime: "",
  });

  // 🚫 Only post owner can see buttons
  if (!user || user.email !== authorEmail) return null;

  // Fetch post data
  useEffect(() => {
    async function fetchPost() {
      try {
        const res = await fetch(`${API_URL}/posts/${postId}`);
        if (!res.ok) throw new Error("Failed to fetch post");

        const data = await res.json();
        setPostData(data);
        setForm({
          title: data.title || "",
          shortDescription: data.shortDescription || "",
          fullDescription: data.fullDescription || "",
          image: data.image || "",
          category: data.category || "",
          readTime: data.readTime || "",
        });
      } catch (err) {
        console.error(err);
      }
    }
    fetchPost();
  }, [postId]);

  // Delete post
  const handleDelete = async () => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This action cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      try {
        const res = await fetch(`${API_URL}/posts/${postId}`, {
          method: "DELETE",
        });

        if (!res.ok) throw new Error("Failed to delete post");

        Swal.fire("Deleted!", "Your post has been deleted.", "success");
        router.push("/my-posts");
      } catch (err) {
        Swal.fire("Error!", err.message, "error");
      }
    }
  };

  // Update post
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/posts/${postId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Update failed");

      Swal.fire("Success!", "Post updated successfully.", "success");
      setIsModalOpen(false);
      router.refresh();
    } catch (err) {
      Swal.fire("Error!", err.message, "error");
    }
  };

  if (!postData) return null;

  return (
    <div className="flex gap-4">
      {/* Update Button */}
      <button
        className="btn btn-warning btn-sm"
        onClick={() => setIsModalOpen(true)}
      >
        Update Post
      </button>

      {/* Delete Button */}
      <button className="btn btn-error btn-sm" onClick={handleDelete}>
        Delete Post
      </button>

      {/* Modal */}
      {isModalOpen && (
        <>
          <input
            type="checkbox"
            id="edit-post-modal"
            className="modal-toggle"
            checked
            readOnly
          />
          <div className="modal modal-open">
            <div className="modal-box max-w-3xl relative">
              <h3 className="font-bold text-lg mb-4">Edit Post</h3>

              <form onSubmit={handleUpdate} className="space-y-3">
                <input
                  type="text"
                  placeholder="Title"
                  className="input input-bordered w-full"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  required
                />

                <input
                  type="text"
                  placeholder="Short Description"
                  className="input input-bordered w-full"
                  value={form.shortDescription}
                  onChange={(e) =>
                    setForm({ ...form, shortDescription: e.target.value })
                  }
                  required
                />

                <textarea
                  placeholder="Full Description"
                  className="textarea textarea-bordered w-full h-32"
                  value={form.fullDescription}
                  onChange={(e) =>
                    setForm({ ...form, fullDescription: e.target.value })
                  }
                  required
                />

                <input
                  type="text"
                  placeholder="Image URL"
                  className="input input-bordered w-full"
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Category"
                    className="input input-bordered w-full"
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                  />
                  <input
                    type="text"
                    placeholder="Read Time"
                    className="input input-bordered w-full"
                    value={form.readTime}
                    onChange={(e) =>
                      setForm({ ...form, readTime: e.target.value })
                    }
                  />
                </div>

                <div className="modal-action">
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => setIsModalOpen(false)}
                  >
                    Cancel
                  </button>

                  <button type="submit" className="btn btn-primary">
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
