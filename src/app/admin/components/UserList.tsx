"use client"
import React, { useState, useMemo, useEffect } from 'react';
import DataTable from 'react-data-table-component';
import styled from 'styled-components';
import { getUsers, UserProfile } from '../../services/userService';

// Styled component for the table to apply Tailwind-like styles
const StyledDataTable = styled(DataTable)`
  .rdt_TableHead {
    background-color: #f9fafb; /* bg-gray-50 */
  }
  .rdt_TableHeadRow {
    border-bottom: 1px solid #e5e7eb; /* divide-gray-200 */
  }
  .rdt_TableCol {
    padding: 12px 24px; /* px-6 py-3 */
    text-align: left;
    font-size: 0.75rem; /* text-xs */
    font-weight: 500; /* font-medium */
    color: #6b7280; /* text-gray-500 */
    text-transform: uppercase;
    letter-spacing: 0.05em; /* tracking-wider */
  }
  .rdt_TableRow {
    border-bottom: 1px solid #e5e7eb; /* divide-gray-200 */
  }
  .rdt_TableCell {
    padding: 16px 24px; /* px-6 py-4 */
    white-space: nowrap;
    font-size: 0.875rem; /* text-sm */
    color: #4b5563; /* text-gray-700 */
  }
  .rdt_TableCell:first-child {
    font-weight: 500; /* font-medium */
    color: #1f2937; /* text-gray-900 */
  }
`;

interface UserListProps {
  users: UserProfile[];
  loading: boolean;
  error: string | null;
}

const UserList: React.FC<UserListProps> = ({ users: initialUsers, loading, error }) => {
  const [users, setUsers] = useState<UserProfile[]>(initialUsers);
  const [filterRole, setFilterRole] = useState<string>('');

  useEffect(() => {
    setUsers(initialUsers);
  }, [initialUsers]);

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilterRole(e.target.value);
  };

  const filteredUsers = useMemo(() => {
    if (!filterRole) {
      return users;
    }
    return users.filter(user => user.role === filterRole);
  }, [users, filterRole]);

  const columns = useMemo(
    () => [
      {
        name: 'ID',
        selector: (row: UserProfile) => row.id,
        sortable: true,
      },
      {
        name: 'Full Name',
        selector: (row: UserProfile) => row.full_name || 'N/A',
        sortable: true,
      },
      {
        name: 'Mobile',
        selector: (row: UserProfile) => row.phone || 'N/A',
        sortable: true,
      },
      {
        name: 'Role',
        selector: (row: UserProfile) => row.role || 'N/A',
        sortable: true,
      },
      {
        name: 'Created At',
        selector: (row: UserProfile) => row.created_at ? new Date(row.created_at).toLocaleDateString() : 'N/A',
        sortable: true,
      },
    ],
    []
  );

  if (loading) {
    return <div className="text-center py-8">Loading users...</div>;
  }

  if (error) {
    return <div className="text-center py-8 text-red-600">Error: {error}</div>;
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold text-gray-700 mb-4">Users List</h2>
      <div className="mb-4">
        <label htmlFor="roleFilter" className="block text-sm font-medium text-gray-700">
          Filter by Role:
        </label>
        <select
          id="roleFilter"
          name="roleFilter"
          className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
          value={filterRole}
          onChange={handleFilterChange}
        >
          <option value="">All Roles</option>
          <option value="admin">Admin</option>
          <option value="user">User</option>
          <option value="deliveryPartner">Delivery Partner</option>
        </select>
      </div>
      <StyledDataTable<any>
        columns={columns}
        data={filteredUsers}
        pagination
        highlightOnHover
        pointerOnHover
        noDataComponent="No users to display"
      />
    </div>
  );
};

export default UserList;
