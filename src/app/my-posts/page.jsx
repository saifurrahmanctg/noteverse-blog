"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Swal from "sweetalert2";
import AuthGuard from "@/components/AuthGuard";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged } from "firebase/auth";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function MyPostsPage() {
  const [posts, setPosts] = useState([]);
  const [userId, setUserId] = useState(null);

  const [editingPost, setEditingPost] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  // Get logged-in user
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) setUserId(user.uid);
    });
    return () => unsub();
  }, []);

  // Fetch user's posts
  useEffect(() => {
    if (!userId) return;

    async function fetchMyPosts() {
      try {
        const res = await fetch(`${API_URL}/posts?authorId=${userId}`);
        if (!res.ok) throw new Error("Failed to fetch posts");

        const data = await res.json();
        setPosts(data);
      } catch (err) {
        Swal.fire("Error", "Failed to fetch your posts.", "error");
      }
    }

    fetchMyPosts();
  }, [userId]);

  // DELETE POST
  const handleDelete = async (postId) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "Your post will be permanently deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it",
    });

    if (result.isConfirmed) {
      try {
        const res = await fetch(
          `${API_URL}/posts/${postId}?authorId=${userId}`,
          {
            method: "DELETE",
          }
        );

        if (!res.ok) throw new Error("Delete failed");

        setPosts(posts.filter((p) => p._id !== postId));
        Swal.fire("Deleted!", "Your post was removed.", "success");
      } catch (err) {
        Swal.fire("Error", "Failed to delete post.", "error");
      }
    }
  };

  // OPEN EDIT MODAL
  const openEditModal = (post) => {
    setEditingPost(post);
    setModalOpen(true);
  };

  // UPDATE POST
  const handleUpdate = async (e) => {
    e.preventDefault();
    const form = e.target;

    const updated = {
      title: form.title.value,
      category: form.category.value,
      image: form.image.value,
      content: form.content.value,
      authorId: userId, //required
    };

    try {
      const res = await fetch(`${API_URL}/posts/${editingPost._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated),
      });

      if (!res.ok) throw new Error("Update failed");

      setPosts((prev) =>
        prev.map((p) => (p._id === editingPost._id ? { ...p, ...updated } : p))
      );

      setModalOpen(false);
      Swal.fire("Updated!", "Your post was successfully updated.", "success");
    } catch (err) {
      Swal.fire("Error", "Update failed.", "error");
    }
  };

  return (
    <AuthGuard>
      <div className="max-w-6xl mx-auto py-10 px-4">
        <h1 className="text-3xl font-bold mb-4">My Posts</h1>

        {posts.length === 0 ? (
          <div className="text-center py-20 opacity-70">
            <h2 className="text-xl font-semibold">No posts found</h2>
            <Link href="/add-post" className="btn btn-primary mt-4">
              Create Your First Post
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="table table-zebra w-full">
              <thead>
                <tr>
                  <th>SL</th>
                  <th>Image</th>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {posts.map((post, index) => (
                  <tr key={post._id}>
                    <td>{index + 1}</td>

                    <td>
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-20 h-12 object-cover rounded"
                      />
                    </td>

                    <td>{post.title}</td>

                    <td>{post.category || "N/A"}</td>

                    <td className="flex gap-2">
                      <Link
                        href={`/posts/${post._id}`}
                        className="btn btn-sm btn-primary"
                      >
                        View
                      </Link>

                      <button
                        className="btn btn-sm btn-warning"
                        onClick={() => openEditModal(post)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-sm btn-error"
                        onClick={() => handleDelete(post._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {modalOpen && (
        <dialog open className="modal modal-bottom sm:modal-middle">
          <div className="modal-box">
            <h3 className="font-bold text-xl mb-4">Edit Post</h3>

            <form onSubmit={handleUpdate} className="space-y-3">
              <input
                name="title"
                defaultValue={editingPost.title}
                className="input input-bordered w-full"
                placeholder="Post Title"
                required
              />

              <input
                name="category"
                defaultValue={editingPost.category}
                className="input input-bordered w-full"
                placeholder="Category"
              />

              <input
                name="image"
                defaultValue={editingPost.image}
                className="input input-bordered w-full"
                placeholder="Image URL"
              />

              <textarea
                name="content"
                defaultValue={editingPost.content}
                className="textarea textarea-bordered w-full"
                placeholder="Content"
              />

              <div className="modal-action">
                <button type="submit" className="btn btn-primary">
                  Save Changes
                </button>
                <button
                  type="button"
                  className="btn"
                  onClick={() => setModalOpen(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </dialog>
      )}
    </AuthGuard>
  );
}
