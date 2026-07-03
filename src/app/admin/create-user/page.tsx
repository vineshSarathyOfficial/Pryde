"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { createUser, UserProfile } from "../../services/userService";
import { showNotification } from "@/app/components/NotificationAlert";

const CreateUserPage = () => {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const storedTheme =
      typeof window !== "undefined"
        ? window.localStorage.getItem("admin-theme")
        : null;
    if (storedTheme === "dark" || storedTheme === "light") {
      setTheme(storedTheme);
    }
  }, []);

  const isDark = theme === "dark";

  const initialFormData: UserProfile = {
    id: "",
    full_name: "",
    mobile: undefined,
    role: "user",
    avatar_url: "",
  };

  const [formData, setFormData] = useState<UserProfile>(initialFormData);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prevData: UserProfile) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevData: UserProfile) => ({
      ...prevData,
      [name]: value === "" ? undefined : parseInt(value, 10),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createUser(formData).then((res) => {
      if (res?.success) {
        showNotification({ message: res.message, type: "success" });
      }
    });
    setFormData(initialFormData);
  };

  const inputClass = `mt-1.5 block w-full px-4 py-3 border rounded-2xl text-xs font-semibold outline-none transition focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 ${
    isDark
      ? "bg-slate-950 border-slate-900 text-slate-100 placeholder:text-slate-500"
      : "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400"
  }`;

  const labelClass = `block text-xs font-bold uppercase tracking-wider ${
    isDark ? "text-slate-455 text-slate-400" : "text-slate-500"
  }`;

  return (
    <div className={`min-h-screen p-6 transition-colors duration-300 relative overflow-hidden flex flex-col justify-center ${
      isDark ? "bg-slate-950 text-white" : "bg-slate-50 text-slate-900"
    }`}>
      {/* Decorative gradient background */}
      <div className="absolute top-[-10%] right-[-10%] w-[400px] h-[400px] rounded-full bg-emerald-500/5 dark:bg-emerald-500/10 blur-[100px] pointer-events-none" />

      <div className="mx-auto w-full max-w-lg z-10 space-y-6">
        {/* Back Link */}
        <Link href="/admin">
          <button className={`inline-flex items-center gap-2 text-xs font-bold transition-all px-3 py-1.5 rounded-xl border ${
            isDark
              ? "border-slate-900 bg-slate-900/50 hover:bg-slate-900 text-slate-300"
              : "border-slate-200 bg-white hover:bg-slate-50 text-slate-600 shadow-xs"
          }`}>
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </button>
        </Link>

        {/* Form Box */}
        <div className={`border p-6 shadow-2xl rounded-[32px] transition ${
          isDark ? "bg-slate-900/30 border-slate-900/60 backdrop-blur-md" : "bg-white border-slate-200"
        }`}>
          <h1 className={`mb-6 text-2xl font-black tracking-tight ${isDark ? "text-white" : "text-black"}`}>
            Create New User
          </h1>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="full_name" className={labelClass}>
                Full Name
              </label>
              <input
                type="text"
                name="full_name"
                id="full_name"
                value={formData.full_name}
                onChange={handleChange}
                className={inputClass}
                placeholder="e.g. John Doe"
                required
              />
            </div>

            <div>
              <label htmlFor="mobile" className={labelClass}>
                Mobile Number
              </label>
              <input
                type="number"
                name="mobile"
                id="phone"
                value={formData.mobile === undefined ? "" : formData.mobile}
                onChange={handleNumberChange}
                className={inputClass}
                placeholder="e.g. 9876543210"
              />
            </div>

            <div>
              <label htmlFor="role" className={labelClass}>
                Role
              </label>
              <select
                name="role"
                id="role"
                value={formData.role}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="user">User</option>
                <option value="delivery_partner">Delivery partner</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="flex w-full justify-center rounded-2xl bg-emerald-600 hover:bg-emerald-500 px-5 py-3.5 text-xs font-bold text-white shadow-sm transition active:scale-[0.98]"
              >
                Create User
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateUserPage;
