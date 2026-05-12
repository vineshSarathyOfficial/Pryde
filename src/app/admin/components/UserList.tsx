"use client";
import React, { useState, useMemo, useEffect } from "react";
import { UserProfile } from "../../services/userService";

interface UserListProps {
  users: UserProfile[];
  loading: boolean;
  error: string | null;
  searchQuery?: string;
}

const UserList: React.FC<UserListProps> = ({
  users: initialUsers,
  loading,
  error,
  searchQuery,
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

  if (loading) return <div className="py-8 text-center">Loading users...</div>;
  if (error) return <div className="py-8 text-center text-red-500">{error}</div>;

  return (
<div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
  {/* TOP BAR */}
  <div className="border-b border-gray-100 p-4">
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      {/* LEFT */}
      <div>
        <h2 className="text-xl font-bold text-black">
          Users
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Manage platform users
        </p>
      </div>

      {/* RIGHT */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        {/* FILTER */}
        <select
          className="rounded-2xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm font-medium text-gray-700 outline-none transition focus:border-black"
          value={filterRole}
          onChange={(e) =>
            setFilterRole(
              e.target.value
            )
          }
        >
          <option value="">
            All Roles
          </option>

          <option value="admin">
            Admin
          </option>

          <option value="user">
            User
          </option>

          <option value="delivery_partner">
            Delivery Partner
          </option>
        </select>

        {/* COUNT */}
        <div className="rounded-2xl bg-black px-4 py-2.5 text-sm font-semibold text-white">
          {filteredUsers.length} Users
        </div>
      </div>
    </div>
  </div>

  {/* TABLE */}
  <div className="overflow-x-auto">
    <table className="min-w-full">
      {/* HEAD */}
      <thead className="sticky top-0 z-10 border-b border-gray-100 bg-gray-50">
        <tr>
          {[
            {
              key: "full_name",
              label: "User",
            },
            {
              key: "phone",
              label: "Phone",
            },
            {
              key: "role",
              label: "Role",
            },
            {
              key: "created_at",
              label: "Created",
            },
          ].map((col) => (
            <th
              key={col.key}
              onClick={() =>
                handleSortChange(
                  col.key
                )
              }
              className="cursor-pointer px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500"
            >
              <span className="inline-flex items-center gap-1">
                {col.label}

                {sortKey ===
                  col.key &&
                  (sortDirection ===
                  "asc"
                    ? "▲"
                    : "▼")}
              </span>
            </th>
          ))}
        </tr>
      </thead>

      {/* BODY */}
      <tbody className="divide-y divide-gray-100">
        {paginatedUsers.map(
          (user, index) => (
            <tr
              key={user.id}
              className={`transition hover:bg-gray-50 ${
                index % 2 === 0
                  ? "bg-white"
                  : "bg-gray-50/30"
              }`}
            >
              {/* USER */}
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  {/* AVATAR */}
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-black text-sm font-bold text-white">
                    {(
                      user.full_name ||
                      "U"
                    )
                      .charAt(0)
                      .toUpperCase()}
                  </div>

                  {/* INFO */}
                  <div>
                    <p className="font-semibold text-black">
                      {user.full_name ||
                        "N/A"}
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      ID: {user.id}
                    </p>
                  </div>
                </div>
              </td>

              {/* PHONE */}
              <td className="px-6 py-4">
                <span className="font-medium text-gray-700">
                  {user.phone ||
                    "N/A"}
                </span>
              </td>

              {/* ROLE */}
              <td className="px-6 py-4">
                <span
                  className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                    user.role ===
                    "admin"
                      ? "bg-red-50 text-red-700"
                      : user.role ===
                        "delivery_partner"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-blue-50 text-blue-700"
                  }`}
                >
                  {user.role ===
                  "admin"
                    ? "Admin"
                    : user.role ===
                      "user"
                    ? "User"
                    : "Delivery Partner"}
                </span>
              </td>

              {/* CREATED */}
              <td className="px-6 py-4">
                <div>
                  <p className="font-medium text-black">
                    {user.created_at
                      ? new Date(
                          user.created_at
                        ).toLocaleDateString()
                      : "N/A"}
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    {user.created_at
                      ? new Date(
                          user.created_at
                        ).toLocaleTimeString()
                      : ""}
                  </p>
                </div>
              </td>
            </tr>
          )
        )}

        {/* EMPTY */}
        {!paginatedUsers.length && (
          <tr>
            <td
              colSpan={4}
              className="px-6 py-16 text-center"
            >
              <div className="flex flex-col items-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gray-100">
                  👥
                </div>

                <p className="mt-4 text-sm font-medium text-gray-500">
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
  <div className="border-t border-gray-100 px-6 py-4">
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      {/* LEFT */}
      <p className="text-sm text-gray-500">
        Showing page{" "}
        <span className="font-semibold text-black">
          {currentPage}
        </span>{" "}
        of{" "}
        <span className="font-semibold text-black">
          {totalPages}
        </span>
      </p>

      {/* PAGINATION */}
      <div className="flex items-center gap-2">
        <button
          className="rounded-2xl border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 active:scale-[0.98] disabled:opacity-40"
          onClick={() =>
            setPage((p) =>
              Math.max(1, p - 1)
            )
          }
          disabled={currentPage === 1}
        >
          Prev
        </button>

        <button
          className="rounded-2xl bg-black px-4 py-2 text-sm font-semibold text-white transition active:scale-[0.98] disabled:opacity-40"
          onClick={() =>
            setPage((p) =>
              Math.min(
                totalPages,
                p + 1
              )
            )
          }
          disabled={
            currentPage === totalPages
          }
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