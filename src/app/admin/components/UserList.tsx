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
    <div className="rounded-2xl bg-white p-4 shadow-md ring-1 ring-slate-100">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold text-slate-800">Users</h2>
          <p className="text-xs text-slate-400">
            {filteredUsers.length} result
            {filteredUsers.length === 1 ? "" : "s"} found
          </p>
        </div>
      </div>

      {/* Filter */}
      <div className="mb-4">
        <select
          className="rounded-md border bg-slate-50 text-slate-700 px-2 py-1 text-xs"
          value={filterRole}
          onChange={(e) => setFilterRole(e.target.value)}
        >
          <option value="">All Roles</option>
          <option value="admin">Admin</option>
          <option value="user">User</option>
          <option value="deliveryPartner">Delivery Partner</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-xs">
          <thead className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wide text-slate-500">
            <tr>
              {[
                { key: "id", label: "ID" },
                { key: "full_name", label: "Name" },
                { key: "phone", label: "Mobile" },
                { key: "role", label: "Role" },
                { key: "created_at", label: "Created" },
              ].map((col) => (
                <th
                  key={col.key}
                  onClick={() => handleSortChange(col.key)}
                  className="cursor-pointer px-3 py-2"
                >
                  <span className="inline-flex items-center gap-1">
                    {col.label}
                    {sortKey === col.key &&
                      (sortDirection === "asc" ? "▲" : "▼")}
                  </span>
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 text-[11px] text-slate-700">
            {paginatedUsers.map((user) => (
              <tr key={user.id} className="hover:bg-slate-50">
                <td className="px-3 py-2 font-mono text-slate-900">
                  {user.id}
                </td>
                <td className="px-3 py-2">{user.full_name || "N/A"}</td>
                <td className="px-3 py-2">{user.phone || "N/A"}</td>
                <td className="px-3 py-2">
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px]">
                    {user.role || "N/A"}
                  </span>
                </td>
                <td className="px-3 py-2">
                  {user.created_at
                    ? new Date(user.created_at).toLocaleDateString()
                    : "N/A"}
                </td>
              </tr>
            ))}

            {!paginatedUsers.length && (
              <tr>
                <td
                  colSpan={5}
                  className="px-3 py-8 text-center text-slate-400"
                >
                  No users to display
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500">
        <span>
          Page {currentPage} of {totalPages}
        </span>

        <div className="flex gap-1">
          <button
            className="rounded px-2 py-1 hover:bg-slate-100"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
          >
            Prev
          </button>

          <button
            className="rounded px-2 py-1 hover:bg-slate-100"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserList;