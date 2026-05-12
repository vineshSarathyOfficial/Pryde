"use client";

import React, {
  useEffect,
  useState,
} from "react";

import { useRouter } from "next/navigation";

import axios from "axios";

import { useProfileStore } from "../store/useProfileStore";

const LoginPage = () => {
  const [username, setUsername] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [error, setError] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const router = useRouter();

  const {
    setProfile,
    role,
  } = useProfileStore();

  useEffect(() => {
    if (role === "admin") {
      router.push("/admin");
    } else if (
      role === "delivery_partner"
    ) {
      router.push(
        "/delivery-partner"
      );
    }
  }, [role]);

  const handleLogin = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const response =
        await axios.post(
          "/api/auth/login",
          {
            username,
            password,
          }
        );

      if (
        response.data.data.role ===
          "admin" ||
        response.data.data.role ===
          "delivery_partner"
      ) {
        localStorage.setItem(
          "token",
          response.data.token
        );

        const profile =
          response?.data.data;

        setProfile({
          ...profile,
          authenticated: true,
        });

        router.push(
          response.data.data.role ===
            "admin"
            ? "/admin"
            : "/delivery-partner"
        );
      } else {
        router.push("/");
      }
    } catch (err) {
      setError(
        "Invalid username or password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gray-50 px-4 py-10">
      {/* BACKGROUND */}
      <div className="absolute inset-0">
        <div className="absolute left-[-100px] top-[-100px] h-[250px] w-[250px] rounded-full bg-blue-100 blur-3xl" />

        <div className="absolute bottom-[-100px] right-[-100px] h-[250px] w-[250px] rounded-full bg-emerald-100 blur-3xl" />
      </div>

      {/* CARD */}
      <div className="relative z-10 w-full max-w-md overflow-hidden rounded-[32px] border border-gray-200 bg-white shadow-xl">
        {/* TOP */}
        <div className="border-b border-gray-100 px-8 py-8 text-center">
          {/* LOGO */}
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-black text-2xl font-bold text-white shadow-sm">
            🚚
          </div>

          <h1 className="mt-5 text-3xl font-bold text-black">
            Welcome Back
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Login to continue to
            dashboard
          </p>
        </div>

        {/* FORM */}
        <div className="p-8">
          <form
            onSubmit={handleLogin}
            className="space-y-5"
          >
            {/* USERNAME */}
            <div>
              <label
                className="mb-2 block text-sm font-semibold text-gray-700"
                htmlFor="username"
              >
                Username or Phone
              </label>

              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) =>
                  setUsername(
                    e.target.value
                  )
                }
                placeholder="Enter username or mobile"
                className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-4 text-sm font-medium text-black outline-none transition placeholder:text-gray-400 focus:border-black focus:bg-white"
                required
              />
            </div>

            {/* PASSWORD */}
            <div>
              <label
                className="mb-2 block text-sm font-semibold text-gray-700"
                htmlFor="password"
              >
                Password
              </label>

              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) =>
                  setPassword(
                    e.target.value
                  )
                }
                placeholder="Enter password"
                className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-4 text-sm font-medium text-black outline-none transition placeholder:text-gray-400 focus:border-black focus:bg-white"
                required
              />
            </div>

            {/* ERROR */}
            {error && (
              <div className="rounded-2xl border border-red-100 bg-red-50 px-4 py-3">
                <p className="text-sm font-medium text-red-600">
                  {error}
                </p>
              </div>
            )}

            {/* BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-2xl bg-black py-4 text-sm font-semibold text-white shadow-sm transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading
                ? "Signing In..."
                : "Sign In"}
            </button>
          </form>
        </div>

        {/* FOOTER */}
        <div className="border-t border-gray-100 bg-gray-50 px-6 py-4 text-center">
          <p className="text-xs text-gray-400">
            Secure logistics admin
            access
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;