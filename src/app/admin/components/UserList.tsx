"use client";

import React, { useState, useMemo, useEffect } from "react";
import { UserProfile } from "../../services/userService";

interface UserListProps {
  users: UserProfile[];
  loading: boolean;
  error: string | null;
  searchQuery?: string;
  isDark?: boolean;
}

const UserList: React.FC<UserListProps> = ({
  users: initialUsers,
  loading,
  error,
  searchQuery,
  isDark = false,
}) => {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [filterRole, setFilterRole] = useState("");
  const [sortKey, setSortKey] = useState<string>("id");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [currentPage, setPage] = useState(1);
  const rowsPerPage = 10;

  useEffect(() => {
    setUsers(initialUsers);
  }, [initialUsers]);

  const handleSortChange = (key: string) => {
    if (sortKey === key) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDirection("asc");
    }
  };

  const filteredUsers = useMemo(() => {
    let result = users;
    if (filterRole) {
      result = result.filter((u) => u.role === filterRole);
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter((u) => {
        return (
          (u.full_name || "").toLowerCase().includes(q) ||
          (u.phone || "").toLowerCase().includes(q) ||
          (u.role || "").toLowerCase().includes(q)
        );
      });
    }
    return result;
  }, [users, filterRole, searchQuery]);

  const sortedUsers = useMemo(() => {
    return [...filteredUsers].sort((a, b) => {
      const valA = (a as any)[sortKey] || "";
      const valB = (b as any)[sortKey] || "";
      if (valA < valB) return sortDirection === "asc" ? -1 : 1;
      if (valA > valB) return sortDirection === "asc" ? 1 : -1;
      return 0;
    });
  }, [filteredUsers, sortKey, sortDirection]);

  const totalPages = Math.ceil(sortedUsers.length / rowsPerPage);
  const paginatedUsers = useMemo(() => {
    const start = (currentPage - 1) * rowsPerPage;
    return sortedUsers.slice(start, start + rowsPerPage);
  }, [sortedUsers, currentPage]);

  if (loading) {
    return (
      <div className={`py-12 text-center text-sm font-semibold transition ${isDark ? "text-slate-400" : "text-slate-500"}`}>
        Loading users...
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-12 text-center text-sm font-bold text-red-500">
        {error}
      </div>
    );
  }

  return (
    <div className={
      isDark
        ? "overflow-hidden rounded-3xl border border-slate-900 bg-slate-900/30 backdrop-blur-md shadow-2xl transition"
        : "overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition"
    }>
      {/* TOP BAR */}
      <div className={`border-b p-5 ${isDark ? "border-slate-900" : "border-slate-100"}`}>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className={`text-lg font-bold tracking-tight ${isDark ? "text-white" : "text-black"}`}>Users</h2>
            <p className="mt-1 text-xs font-semibold text-slate-400">Manage platform users</p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            {/* FILTER */}
            <select
              className={`rounded-2xl border px-4 py-2.5 text-xs font-semibold outline-none transition cursor-pointer ${
                isDark
                  ? "bg-slate-950 border-slate-800 text-slate-350 focus:border-emerald-500/50"
                  : "bg-slate-50 border-slate-200 text-slate-700 focus:border-black"
              }`}
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value)}
            >
              <option value="">All Roles</option>
              <option value="admin">Admin</option>
              <option value="user">User</option>
              <option value="delivery_partner">Delivery Partner</option>
            </select>

            {/* COUNT */}
            <div className={`rounded-2xl px-4 py-2.5 text-xs font-bold ${
              isDark ? "bg-slate-800 text-slate-205 text-slate-200 border border-slate-700" : "bg-black text-white"
            }`}>
              {filteredUsers.length} Users
            </div>
          </div>
        </div>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className={`border-b ${isDark ? "bg-slate-950/40 border-slate-900 text-slate-400" : "bg-slate-50 border-slate-100 text-slate-500"}`}>
            <tr className="text-left text-xs font-semibold tracking-wide uppercase">
              {[
                { key: "full_name", label: "User" },
                { key: "phone", label: "Phone" },
                { key: "role", label: "Role" },
                { key: "created_at", label: "Created" },
              ].map((col) => (
                <th
                  key={col.key}
                  onClick={() => handleSortChange(col.key)}
                  className="cursor-pointer px-6 py-4.5"
                >
                  <span className="inline-flex items-center gap-1.5">
                    {col.label}
                    {sortKey === col.key &&
                      (sortDirection === "asc" ? "▲" : "▼")}
                  </span>
                </th>
              ))}
            </tr>
          </thead>

          <tbody className={`divide-y ${isDark ? "divide-slate-900" : "divide-slate-100"}`}>
            {paginatedUsers.map((user) => (
              <tr
                key={user.id}
                className={`transition-all duration-200 ${
                  isDark
                    ? "hover:bg-slate-800/10"
                    : "hover:bg-slate-50/50"
                }`}
              >
                {/* USER */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    {/* AVATAR */}
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-sm font-extrabold text-white shadow-sm">
                      {(user.full_name || "U").charAt(0).toUpperCase()}
                    </div>

                    {/* INFO */}
                    <div>
                      <p className={`text-sm font-bold ${isDark ? "text-slate-150 text-slate-200" : "text-black"}`}>
                        {user.full_name || "N/A"}
                      </p>
                      <p className="mt-1 text-xs text-slate-405 text-slate-400">
                        ID: {user.id}
                      </p>
                    </div>
                  </div>
                </td>

                {/* PHONE */}
                <td className="px-6 py-4">
                  <span className={`text-xs font-semibold ${isDark ? "text-slate-300" : "text-slate-700"}`}>
                    {user.phone || "N/A"}
                  </span>
                </td>

                {/* ROLE */}
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider border ${
                      user.role === "admin"
                        ? isDark
                          ? "bg-red-950/40 border-red-900/30 text-red-405 text-red-400"
                          : "bg-red-50 border-red-100/50 text-red-700"
                        : user.role === "delivery_partner"
                          ? isDark
                            ? "bg-emerald-950/40 border-emerald-900/30 text-emerald-400"
                            : "bg-emerald-50 border-emerald-100/50 text-emerald-700"
                          : isDark
                            ? "bg-blue-950/40 border-blue-900/30 text-blue-400"
                            : "bg-blue-50 border-blue-100/50 text-blue-700"
                    }`}
                  >
                    {user.role === "admin"
                      ? "Admin"
                      : user.role === "user"
                        ? "User"
                        : "Delivery Partner"}
                  </span>
                </td>

                {/* CREATED */}
                <td className="px-6 py-4">
                  <div>
                    <p className={`text-xs font-semibold ${isDark ? "text-slate-200" : "text-black"}`}>
                      {user.created_at
                        ? new Date(user.created_at).toLocaleDateString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })
                        : "N/A"}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {user.created_at
                        ? new Date(user.created_at).toLocaleTimeString("en-IN", {
                            hour: "2-digit",
                            minute: "2-digit",
                          })
                        : ""}
                    </p>
                  </div>
                </td>
              </tr>
            ))}

            {/* EMPTY */}
            {!paginatedUsers.length && (
              <tr>
                <td colSpan={4} className="px-6 py-16 text-center">
                  <div className="flex flex-col items-center justify-center">
                    <div className={`flex h-14 w-14 items-center justify-center rounded-full text-2xl ${
                      isDark ? "bg-slate-900 text-slate-400" : "bg-slate-100 text-slate-500"
                    }`}>
                      👥
                    </div>
                    <p className="mt-4 text-xs font-bold text-slate-400">
                      No users found
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* FOOTER */}
      <div className={`border-t p-4 ${isDark ? "border-slate-900 bg-slate-950/20" : "border-slate-100 bg-slate-50/30"}`}>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-bold text-slate-400">
            Page {currentPage} of {totalPages || 1}
          </p>

          <div className="flex items-center gap-2">
            <button
              className={`rounded-2xl border px-4 py-2.5 text-xs font-bold transition active:scale-[0.98] disabled:opacity-40 ${
                isDark
                  ? "border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              Prev
            </button>

            <button
              className={`rounded-2xl px-4 py-2.5 text-xs font-bold text-white transition active:scale-[0.98] disabled:opacity-40 ${
                isDark ? "bg-slate-800 hover:bg-slate-700 border border-slate-700" : "bg-black hover:opacity-90"
              }`}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages || totalPages === 0}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserList;
