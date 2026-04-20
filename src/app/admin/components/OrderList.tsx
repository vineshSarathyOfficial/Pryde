"use client"
import React, { useState, useMemo, useEffect } from 'react';
import OrderActionModal from './OrderActionModal';
import OrderDetailModal from './OrderDetailModal';
import { OrderData } from '../../services/orderService';
import { UserProfile } from '../../services/userService';

interface OrderListProps {
  orders: OrderData[];
  loading: boolean;
  error: string | null;
  users: UserProfile[];
  searchQuery?: string;
}

const OrderList: React.FC<OrderListProps> = ({ orders: initialOrders, loading, error, users, searchQuery }) => {
  const [orders, setOrders] = useState<OrderData[]>(initialOrders);
  const [isActionModalOpen, setIsActionModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<OrderData | null>(null);
  const [actionType, setActionType] = useState<'assign' | 'status'>('assign');
  const [sortKey, setSortKey] = useState<'id' | 'sender_name' | 'status' | 'deliveryPartner' | 'amount'>('id');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [page, setPage] = useState(1);
  const pageSize = 10;

  useEffect(() => {
    setOrders(initialOrders);
  }, [initialOrders]);

  const handleAssignClick = (order: OrderData) => {
    setSelectedOrder(order);
    setActionType('assign');
    setIsActionModalOpen(true);
  };

  const handleChangeStatusClick = (order: OrderData) => {
    setSelectedOrder(order);
    setActionType('status');
    setIsActionModalOpen(true);
  };

  const handleViewClick = (order: OrderData) => {
    setSelectedOrder(order);
    setIsDetailModalOpen(true);
  };

  const handleActionModalClose = () => {
    setIsActionModalOpen(false);
    setSelectedOrder(null);
  };

  const handleDetailModalClose = () => {
    setIsDetailModalOpen(false);
    setSelectedOrder(null);
  };

  const handleConfirmAction = (orderId: string, value: string) => {
    setOrders((prevOrders: OrderData[]) =>
      prevOrders.map((order: OrderData) => {
        if (order.id === orderId) {
          if (actionType === 'assign') {
            return { ...order, deliveryPartner: value };
          } else if (actionType === 'status') {
            return { ...order, status: value as OrderData['status'] };
          }
        }
        return order;
      })
    );
  };
  const filteredOrders = useMemo(() => {
    if (!searchQuery) {
      return orders;
    }
    const q = searchQuery.toLowerCase();
    return orders.filter((order) => {
      return (
        order.id.toLowerCase().includes(q) ||
        order.sender_name.toLowerCase().includes(q) ||
        (order.deliveryPartner || '').toLowerCase().includes(q)
      );
    });
  }, [orders, searchQuery]);
  const sortedOrders = useMemo(() => {
    const data = [...filteredOrders];
    data.sort((a, b) => {
      const dir = sortDirection === 'asc' ? 1 : -1;
      if (sortKey === 'amount') {
        const left = Number(a.amount) || 0;
        const right = Number(b.amount) || 0;
        return left === right ? 0 : left > right ? dir : -dir;
      }
      const left = (sortKey === 'deliveryPartner'
        ? a.deliveryPartner || ''
        : sortKey === 'status'
        ? a.status || ''
        : sortKey === 'sender_name'
        ? a.sender_name
        : a.id
      ).toString().toLowerCase();
      const right = (sortKey === 'deliveryPartner'
        ? b.deliveryPartner || ''
        : sortKey === 'status'
        ? b.status || ''
        : sortKey === 'sender_name'
        ? b.sender_name
        : b.id
      ).toString().toLowerCase();
      if (left === right) return 0;
      return left > right ? dir : -dir;
    });
    return data;
  }, [filteredOrders, sortKey, sortDirection]);

  const totalPages = Math.max(1, Math.ceil(sortedOrders.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const paginatedOrders = useMemo(
    () => sortedOrders.slice((currentPage - 1) * pageSize, currentPage * pageSize),
    [sortedOrders, currentPage]
  );

  const handleSortChange = (key: typeof sortKey) => {
    setPage(1);
    if (sortKey === key) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDirection('asc');
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading orders...</div>;
  }

  if (error) {
    return <div className="text-center py-8 text-red-600">Error: {error}</div>;
  }

  console.log(paginatedOrders)
  return (
    <div className="rounded-2xl bg-white p-4 shadow-md ring-1 ring-slate-100">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold text-slate-800">Orders</h2>
          <p className="text-xs text-slate-400">
            {filteredOrders.length} result{filteredOrders.length === 1 ? '' : 's'} found
          </p>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-xs">
          <thead className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wide text-slate-500">
            <tr>
              <th
                className="cursor-pointer px-3 py-2"
                onClick={() => handleSortChange('id')}
              >
                <span className="inline-flex items-center gap-1">
                  Order ID
                  {sortKey === 'id' && (sortDirection === 'asc' ? '▲' : '▼')}
                </span>
              </th>
              <th
                className="cursor-pointer px-3 py-2"
                onClick={() => handleSortChange('sender_name')}
              >
                <span className="inline-flex items-center gap-1">
                  Customer
                  {sortKey === 'sender_name' && (sortDirection === 'asc' ? '▲' : '▼')}
                </span>
              </th>
              <th
                className="cursor-pointer px-3 py-2"
                onClick={() => handleSortChange('status')}
              >
                <span className="inline-flex items-center gap-1">
                  Status
                  {sortKey === 'status' && (sortDirection === 'asc' ? '▲' : '▼')}
                </span>
              </th>
              <th
                className="cursor-pointer px-3 py-2"
                onClick={() => handleSortChange('deliveryPartner')}
              >
                <span className="inline-flex items-center gap-1">
                  Delivery Partner
                  {sortKey === 'deliveryPartner' && (sortDirection === 'asc' ? '▲' : '▼')}
                </span>
              </th>
              <th
                className="cursor-pointer px-3 py-2 text-right"
                onClick={() => handleSortChange('amount')}
              >
                <span className="inline-flex items-center gap-1">
                  Amount
                  {sortKey === 'amount' && (sortDirection === 'asc' ? '▲' : '▼')}
                </span>
              </th>
              <th className="px-3 py-2 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-[11px] text-slate-700">
            {paginatedOrders.map((row) => (
              <tr key={row.id} className="hover:bg-slate-50">
                <td className="px-3 py-2 font-mono text-[11px] text-slate-900">{row.id}</td>
                <td className="px-3 py-2">{row.sender_name}</td>
                <td className="px-3 py-2">
                  <span className="inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-700">
                    {row.status}
                  </span>
                </td>
                <td className="px-3 py-2">
                  {row.deliveryPartner || (
                    <span className="text-[10px] text-slate-400">Unassigned</span>
                  )}
                </td>
                <td className="px-3 py-2 text-right">
                  ₹{Number(row.amount || 0).toFixed(2)}
                </td>
                <td className="px-3 py-2 text-right">
                  <div className="inline-flex items-center gap-2">
                    <button
                      onClick={() => handleViewClick(row)}
                      className="rounded-full px-2 py-1 text-[10px] font-semibold text-indigo-600 hover:bg-indigo-50"
                    >
                      View
                    </button>
                    {!row.deliveryPartnerID && (
                      <button
                        onClick={() => handleAssignClick(row)}
                        className="rounded-full px-2 py-1 text-[10px] font-semibold text-sky-600 hover:bg-sky-50"
                      >
                        Assign
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
            {!paginatedOrders.length && (
              <tr>
                <td colSpan={6} className="px-3 py-8 text-center text-[11px] text-slate-400">
                  No orders to display
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500">
        <span>
          Page {currentPage} of {totalPages}
        </span>
        <div className="inline-flex items-center gap-1">
          <button
            type="button"
            className="rounded-full px-2 py-1 text-[10px] text-slate-600 hover:bg-slate-100"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
          >
            Prev
          </button>
          <button
            type="button"
            className="rounded-full px-2 py-1 text-[10px] text-slate-600 hover:bg-slate-100"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      </div>
      <OrderActionModal
        isOpen={isActionModalOpen}
        onClose={handleActionModalClose}
        order={selectedOrder}
        actionType={actionType}
        onConfirm={handleConfirmAction}
        users={users}
      />

      <OrderDetailModal
        isOpen={isDetailModalOpen}
        onClose={handleDetailModalClose}
        order={selectedOrder}
      />
    </div>
  );
};

export default OrderList;
