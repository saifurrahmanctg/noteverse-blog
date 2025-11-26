"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthProvider";
import Swal from "sweetalert2";

export default function ProfilePage() {
  const { user, loading, updateUserProfile } = useAuth();
  const [form, setForm] = useState({ displayName: "", photoURL: "" });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({
        displayName: user.displayName || "",
        photoURL: user.photoURL || "",
      });
    }
  }, [user]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await updateUserProfile(form.displayName, form.photoURL);
      Swal.fire({
        icon: "success",
        title: "Profile Updated",
        text: "Your profile information has been updated successfully.",
      });
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: "error",
        title: "Update Failed",
        text: err.message,
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading)
    return <p className="text-center mt-10 text-white">Loading...</p>;
  if (!user)
    return <p className="text-center mt-10 text-white">User not logged in.</p>;

  return (
    <div className="max-w-3xl mx-auto py-16 px-4 text-white">
      <h1 className="text-3xl font-bold mb-6">My Profile</h1>

      <div className="flex flex-col items-center mb-8">
        <img
          src={form.photoURL || "/default-avatar.png"}
          alt={form.displayName || "User Avatar"}
          className="w-32 h-32 rounded-full mb-4 object-cover border-2 border-indigo-500"
        />
        <h2 className="text-2xl font-semibold">
          {form.displayName || "Your Name"}
        </h2>
        <p className="text-gray-400">{user.email}</p>
      </div>

      <form
        onSubmit={handleUpdate}
        className="bg-gray-900 p-6 rounded-xl shadow-lg flex flex-col gap-4"
      >
        <div>
          <label className="label">
            <span className="label-text text-white">Name</span>
          </label>
          <input
            type="text"
            className="input input-bordered w-full text-white bg-gray-800 border-gray-700 placeholder-gray-400"
            placeholder="Your Name"
            value={form.displayName}
            onChange={(e) => setForm({ ...form, displayName: e.target.value })}
            required
          />
        </div>

        <div>
          <label className="label">
            <span className="label-text text-white">Photo URL</span>
          </label>
          <input
            type="text"
            className="input input-bordered w-full text-white bg-gray-800 border-gray-700 placeholder-gray-400"
            placeholder="Profile Photo URL"
            value={form.photoURL}
            onChange={(e) => setForm({ ...form, photoURL: e.target.value })}
          />
        </div>

        <button
          type="submit"
          className="btn btn-indigo mt-4 w-full"
          disabled={submitting}
        >
          {submitting ? "Updating..." : "Update Profile"}
        </button>
      </form>
    </div>
  );
}
