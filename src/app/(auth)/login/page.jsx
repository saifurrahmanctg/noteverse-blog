"use client";
import {
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { auth } from "../../../lib/firebase";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { FcGoogle } from "react-icons/fc";
import Link from "next/link";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleCredentials = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push("/");
    } catch (err) {
      alert(err.message);
    }
  };

  const handleGoogle = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      router.push("/");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-900 dark:to-gray-800 px-4">
      <div className="w-full max-w-md p-8 rounded-2xl shadow-xl backdrop-blur-xl bg-white/60 dark:bg-black/40 border border-white/20">
        <h2 className="text-3xl font-bold text-center mb-2">Welcome Back</h2>
        <p className="text-center text-sm text-gray-600 dark:text-gray-300 mb-8">
          Login to continue your journey ✨
        </p>

        {/* Login Form */}
        <form onSubmit={handleCredentials}>
          <label className="block font-medium">Email</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="name@example.com"
            className="input input-bordered w-full mt-1 mb-4"
          />

          <label className="block font-medium">Password</label>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="••••••••"
            className="input input-bordered w-full mt-1"
          />

          <button className="btn btn-primary w-full mt-6">Login</button>
        </form>

        {/* Divider */}
        <div className="divider my-6">OR</div>

        {/* Google Login Button */}
        <button
          onClick={handleGoogle}
          className="btn btn-outline w-full gap-3 hover:bg-gray-100 dark:hover:bg-gray-700"
        >
          <FcGoogle className="text-xl" />
          Continue with Google
        </button>

        <p className="text-center text-sm text-gray-600 dark:text-gray-300 mt-8">
          If you don't have an account, please{" "}
          <Link href="/register">Register</Link>.
        </p>
      </div>
    </div>
  );
}
