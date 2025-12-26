"use client"
import React, { useState, useMemo, useEffect } from 'react';
import DataTable from 'react-data-table-component';
import styled from 'styled-components';
import OrderActionModal from './OrderActionModal';
import OrderDetailModal from './OrderDetailModal'; // Import the new OrderDetailModal
import { getOrderList, OrderData } from '../../services/orderService'; // Import getOrderList and OrderData
import { UserProfile } from '../../services/userService';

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

interface OrderListProps {
  orders: OrderData[];
  loading: boolean;
  error: string | null;
  users: UserProfile[];
}

const OrderList: React.FC<OrderListProps> = ({ orders: initialOrders, loading, error ,users}) => {
  const [orders, setOrders] = useState<OrderData[]>(initialOrders);
  const [isActionModalOpen, setIsActionModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<OrderData | null>(null);
  const [actionType, setActionType] = useState<'assign' | 'status'>('assign');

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
// console.log(orders)
  const columns = useMemo(
    () => [
      {
        name: 'Order ID',
        selector: (row: OrderData) => row.id,
        sortable: true,
      },
      {
        name: 'Customer',
        selector: (row: OrderData) => row.sender_name,
        sortable: true,
      },
      {
        name: 'Status',
        selector: (row: OrderData) => row.status,
        sortable: true,
      },
      {
        name: 'Delivery Partner',
        selector: (row: OrderData) => row.deliveryPartner || 'Unassigned', // Use deliveryPartner
        sortable: true,
      },
      {
        name: 'Amount',
        selector: (row: OrderData) => `$${row.package_value}`,
        sortable: true,
      },
      {
        name: 'Actions',
        cell: (row: OrderData) => (
          <div className="flex">
            <button
              onClick={() => handleViewClick(row)}
              className="text-indigo-600 hover:text-indigo-900 mr-2"
            >
              View
            </button>
            {!row.deliveryPartnerID && <button
            onClick={() => handleAssignClick(row)}
              className="text-blue-600 hover:text-blue-900 mr-2"
            >
              Assign
            </button>}
            {/* <button
              onClick={() => handleChangeStatusClick(row)}
              className="text-green-600 hover:text-green-900"
            >
              Change Status
            </button> */}
          </div>
        ),
        ignoreRowClick: true,
        $allowOverflow: true, // Use transient prop to prevent passing to DOM
        $button: true, // Use transient prop to prevent passing to DOM
      },
    ],
    [handleAssignClick, handleChangeStatusClick, handleViewClick]
  );

  if (loading) {
    return <div className="text-center py-8">Loading orders...</div>;
  }

  if (error) {
    return <div className="text-center py-8 text-red-600">Error: {error}</div>;
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold text-gray-700 mb-4">Orders List</h2>
      <StyledDataTable<any>
        columns={columns}
        data={orders}
        pagination
        highlightOnHover
        pointerOnHover
        noDataComponent="No orders to display"
      />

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
