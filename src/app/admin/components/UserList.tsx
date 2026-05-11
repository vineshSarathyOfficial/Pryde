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
      {/* HEADER */}
      <div className="border-b border-gray-100 p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {/* LEFT */}
          <div>
            <h2 className="text-lg font-bold text-black">
              Users
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {filteredUsers.length} result
              {filteredUsers.length === 1
                ? ""
                : "s"}{" "}
              found
            </p>
          </div>

          {/* STATS */}
          {/* <div className="flex items-center gap-2 overflow-x-auto">

            <div className="rounded-2xl bg-blue-50 px-3 py-2">
              <p className="text-[11px] font-semibold text-blue-700">
                Total
              </p>

              <p className="text-sm font-bold text-blue-900">
                {filteredUsers.length}
              </p>
            </div>

            <div className="rounded-2xl bg-emerald-50 px-3 py-2">
              <p className="text-[11px] font-semibold text-emerald-700">
                Delivery Partners
              </p>

              <p className="text-sm font-bold text-emerald-900">
                {
                  filteredUsers.filter(
                    (u) =>
                      u.role ===
                      "delivery_partner"
                  ).length
                }
              </p>
            </div>
          </div> */}
        </div>

        {/* FILTER */}
        <div className="mt-4">
          <select
            className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-medium text-gray-700 outline-none transition focus:border-black sm:w-auto"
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
        </div>
      </div>

      {/* MOBILE VIEW */}
      <div className="block md:hidden">
        <div className="divide-y divide-gray-100">
          {paginatedUsers.map((user) => (
            <div
              key={user.id}
              className="p-4"
            >
              <div className="flex items-start justify-between gap-3">
                {/* LEFT */}
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-black">
                    {user.full_name ||
                      "N/A"}
                  </p>

                  <p className="mt-1 text-sm text-gray-600">
                    {user.phone ||
                      "N/A"}
                  </p>

                  <p className="mt-2 text-xs text-gray-400">
                    {user.created_at
                      ? new Date(
                        user.created_at
                      ).toLocaleDateString()
                      : "N/A"}
                  </p>
                </div>

                {/* ROLE */}
                <div>
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-[10px] font-semibold ${user.role ===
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
                        : user.role ===
                          "delivery_partner"
                          ? "Delivery Partner"
                          : "N/A"}
                  </span>
                </div>
              </div>
            </div>
          ))}

          {!paginatedUsers.length && (
            <div className="p-10 text-center">
              <p className="text-sm text-gray-400">
                No users to display
              </p>
            </div>
          )}
        </div>
      </div>

      {/* DESKTOP TABLE */}
      <div className="hidden overflow-x-auto md:block">
        <table className="min-w-full">
          {/* HEAD */}
          <thead className="border-b border-gray-100 bg-gray-50">
            <tr className="text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
              {[
                {
                  key: "full_name",
                  label: "Name",
                },
                {
                  key: "phone",
                  label: "Mobile",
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
                  className="cursor-pointer px-5 py-4"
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
          <tbody className="divide-y divide-gray-100 text-sm">
            {paginatedUsers.map(
              (user) => (
                <tr
                  key={user.id}
                  className="transition hover:bg-gray-50"
                >
                  {/* NAME */}
                  <td className="px-5 py-4">
                    <div>
                      <p className="font-semibold text-black">
                        {user.full_name ||
                          "N/A"}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        ID: {user.id}
                      </p>
                    </div>
                  </td>

                  {/* PHONE */}
                  <td className="px-5 py-4 font-medium text-black">
                    {user.phone ||
                      "N/A"}
                  </td>

                  {/* ROLE */}
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${user.role ===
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
                          : user.role ===
                            "delivery_partner"
                            ? "Delivery Partner"
                            : "N/A"}
                    </span>
                  </td>

                  {/* CREATED */}
                  <td className="px-5 py-4 text-gray-600">
                    {user.created_at
                      ? new Date(
                        user.created_at
                      ).toLocaleDateString()
                      : "N/A"}
                  </td>
                </tr>
              )
            )}

            {!paginatedUsers.length && (
              <tr>
                <td
                  colSpan={5}
                  className="px-5 py-12 text-center"
                >
                  <p className="text-sm text-gray-400">
                    No users to display
                  </p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      <div className="border-t border-gray-100 p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-gray-500">
            Page {currentPage} of{" "}
            {totalPages}
          </p>

          <div className="flex items-center gap-2">
            {/* PREV */}
            <button
              className="rounded-2xl border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 transition active:scale-[0.98] disabled:opacity-50"
              onClick={() =>
                setPage((p) =>
                  Math.max(1, p - 1)
                )
              }
              disabled={currentPage === 1}
            >
              Prev
            </button>

            {/* NEXT */}
            <button
              className="rounded-2xl bg-black px-4 py-2 text-sm font-semibold text-white transition active:scale-[0.98] disabled:opacity-50"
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