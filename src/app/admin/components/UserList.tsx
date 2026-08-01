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
  const [sortKey, setSortKey] = useState<string>("created_at");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");
  const [currentPage, setPage] = useState(1);
  const rowsPerPage = 10;

  useEffect(() => {
    setUsers(initialUsers);
  }, [initialUsers]);

  const handleSortChange = (key: string) => {
    setPage(1);
    if (sortKey === key) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDirection("asc");
    }
  };

  // Base list filtered ONLY by search (to count roles correctly)
  const baseFilteredUsers = useMemo(() => {
    let result = users;

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter((u) => {
        return (
          (u.full_name || "").toLowerCase().includes(q) ||
          (u.phone || "").toLowerCase().includes(q) ||
          (u.mobile ? String(u.mobile) : "").includes(q) ||
          (u.role || "").toLowerCase().includes(q)
        );
      });
    }

    return result;
  }, [users, searchQuery]);

  // Dynamic counts for each role tab
  const roleCounts = useMemo(() => {
    return {
      all: baseFilteredUsers.length,
      admin: baseFilteredUsers.filter((u) => u.role === "admin").length,
      user: baseFilteredUsers.filter((u) => u.role === "user").length,
      delivery_partner: baseFilteredUsers.filter(
        (u) => u.role === "delivery_partner",
      ).length,
    };
  }, [baseFilteredUsers]);

  // Apply final role filter
  const filteredUsers = useMemo(() => {
    if (!filterRole) {
      return baseFilteredUsers;
    }
    return baseFilteredUsers.filter((u) => u.role === filterRole);
  }, [baseFilteredUsers, filterRole]);

  const sortedUsers = useMemo(() => {
    return [...filteredUsers].sort((a, b) => {
      let valA = (a as any)[sortKey] ?? "";
      let valB = (b as any)[sortKey] ?? "";

      if (sortKey === "created_at") {
        valA = valA ? new Date(valA).getTime() : 0;
        valB = valB ? new Date(valB).getTime() : 0;
      } else {
        valA = valA.toString().toLowerCase();
        valB = valB.toString().toLowerCase();
      }

      if (valA < valB) return sortDirection === "asc" ? -1 : 1;
      if (valA > valB) return sortDirection === "asc" ? 1 : -1;
      return 0;
    });
  }, [filteredUsers, sortKey, sortDirection]);

  const totalPages = Math.max(1, Math.ceil(sortedUsers.length / rowsPerPage));
  const pageCurrent = Math.min(currentPage, totalPages);

  const paginatedUsers = useMemo(() => {
    const start = (pageCurrent - 1) * rowsPerPage;
    return sortedUsers.slice(start, start + rowsPerPage);
  }, [sortedUsers, pageCurrent]);

  if (loading) return <div className="py-8 text-center">Loading users...</div>;
  if (error)
    return <div className="py-8 text-center text-red-500">{error}</div>;

  const getRoleBadge = (role?: string) => {
    switch (role) {
      case "admin":
        return "bg-rose-500/10 text-rose-400 border border-rose-500/20";
      case "delivery_partner":
        return "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20";
      case "user":
        return "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20";
      default:
        return "bg-slate-500/10 text-slate-400 border border-slate-500/20";
    }
  };

  const getRoleLabel = (role?: string) => {
    switch (role) {
      case "admin":
        return "Admin";
      case "delivery_partner":
        return "Delivery Partner";
      case "user":
        return "Customer";
      default:
        return "N/A";
    }
  };

  return (
    <div
      className={`overflow-hidden rounded-3xl border shadow-lg ${
        isDark
          ? "border-slate-800 bg-slate-900/50 text-white"
          : "border-slate-200 bg-white text-slate-800"
      }`}
    >
      {/* 1. FILTER TABS */}
      <div
        className={`border-b p-5 ${isDark ? "border-slate-800/80 bg-slate-900/40" : "border-slate-100 bg-slate-50/50"}`}
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-2 text-xs font-semibold text-slate-400">
              Roles:
            </span>
            {[
              { key: "", label: "All Roles", count: roleCounts.all },
              { key: "admin", label: "Admins", count: roleCounts.admin },
              { key: "user", label: "Customers", count: roleCounts.user },
              {
                key: "delivery_partner",
                label: "Partners",
                count: roleCounts.delivery_partner,
              },
            ].map((tab) => {
              const active = filterRole === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => {
                    setFilterRole(tab.key);
                    setPage(1);
                  }}
                  className={`flex items-center gap-2 rounded-xl border px-3.5 py-1.5 text-xs font-bold transition-all ${
                    active
                      ? "border-slate-800 bg-slate-950 text-white shadow-md dark:border-white dark:bg-white dark:text-slate-950"
                      : isDark
                        ? "border-slate-800/80 bg-slate-900 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                        : "border-gray-200 bg-white text-slate-600 hover:bg-gray-50"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`rounded px-1.5 py-0.5 text-[9px] ${
                      active
                        ? isDark
                          ? "bg-slate-800 text-white"
                          : "bg-gray-100 text-slate-900"
                        : isDark
                          ? "bg-slate-950 text-slate-500"
                          : "bg-gray-100 text-slate-400"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="text-xs font-medium text-slate-400">
            {filteredUsers.length} user{filteredUsers.length === 1 ? "" : "s"}{" "}
            listed
          </div>
        </div>
      </div>

      {/* 2. TABLE VIEW */}
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse">
          <thead>
            <tr
              className={`border-b text-left text-[10px] font-bold tracking-wider text-slate-400 uppercase ${
                isDark
                  ? "border-slate-800 bg-slate-900/60"
                  : "border-slate-100 bg-slate-50"
              }`}
            >
              {[
                { key: "full_name", label: "User" },
                { key: "phone", label: "Phone" },
                { key: "role", label: "Role" },
                { key: "created_at", label: "Registration Date" },
              ].map((col) => (
                <th
                  key={col.key}
                  onClick={() => handleSortChange(col.key)}
                  className="cursor-pointer px-6 py-4 font-semibold select-none"
                >
                  <span className="flex items-center gap-1.5">
                    {col.label}
                    {sortKey === col.key &&
                      (sortDirection === "asc" ? "▲" : "▼")}
                  </span>
                </th>
              ))}
            </tr>
          </thead>

          <tbody
            className={`divide-y text-xs ${isDark ? "divide-slate-850" : "divide-gray-100"}`}
          >
            {paginatedUsers.map((user) => (
              <tr
                key={user.id}
                className={`transition-colors duration-150 ${
                  isDark ? "hover:bg-slate-800/30" : "hover:bg-slate-50/50"
                }`}
              >
                {/* User avatar & info */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-tr from-indigo-500 to-sky-400 text-sm font-bold text-white uppercase shadow-sm">
                      {(user.full_name || "U").charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm leading-snug font-bold">
                        {user.full_name || "N/A"}
                      </p>
                      <p className="mt-0.5 text-[10px] text-slate-500">
                        ID: {user.id}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Phone */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="font-semibold">
                    {user.phone || user.mobile || "N/A"}
                  </span>
                </td>

                {/* Role */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase ${getRoleBadge(user.role)}`}
                  >
                    {getRoleLabel(user.role)}
                  </span>
                </td>

                {/* Registration Date */}
                <td className="px-6 py-4 whitespace-nowrap">
                  {user.created_at ? (
                    <div>
                      <p className="font-semibold">
                        {new Date(user.created_at).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                      <p className="mt-0.5 text-[10px] text-slate-500">
                        {new Date(user.created_at).toLocaleTimeString("en-IN", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  ) : (
                    <span className="text-slate-500 italic">N/A</span>
                  )}
                </td>
              </tr>
            ))}

            {paginatedUsers.length === 0 && (
              <tr>
                <td
                  colSpan={4}
                  className="px-6 py-16 text-center text-slate-500 italic"
                >
                  No users found matching filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* 3. PAGINATION FOOTER */}
      <div
        className={`border-t p-4 ${isDark ? "border-slate-800/80 bg-slate-900/20" : "border-slate-100 bg-slate-50/20"}`}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-semibold text-slate-400">
            Showing Page {pageCurrent} of {totalPages}
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              className={`rounded-xl border px-4 py-2 text-xs font-bold transition-all active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40 ${
                isDark
                  ? "border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700"
                  : "border-gray-250 bg-white text-slate-700 hover:bg-slate-50"
              }`}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={pageCurrent === 1}
            >
              Prev
            </button>

            <button
              type="button"
              className={`rounded-xl px-4 py-2 text-xs font-bold transition-all active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40 ${
                isDark
                  ? "bg-slate-100 text-slate-950 hover:bg-white"
                  : "bg-black text-white hover:opacity-95"
              }`}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={pageCurrent === totalPages}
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
