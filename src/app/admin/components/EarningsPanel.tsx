"use client"

import React, { useEffect, useMemo, useState } from 'react';
import { UserProfile } from '../../services/userService';
import {
  AdminEarningsResponse,
  AdminHandover,
  fetchAdminEarnings,
  fetchAdminHandovers,
  createAdminHandover,
} from '../services/earningsService';
import { AdminCashPendingDriver, fetchAdminCashPending, transferCashTransaction } from '../services/cashPendingService';

interface EarningsPanelProps {
  partners: UserProfile[];
}

const EarningsPanel: React.FC<EarningsPanelProps> = ({ partners }) => {
  const [selectedPartnerId, setSelectedPartnerId] = useState<string>('');
  const [fromDate, setFromDate] = useState<string>('');
  const [toDate, setToDate] = useState<string>('');
  const [earnings, setEarnings] = useState<AdminEarningsResponse | null>(null);
  const [handovers, setHandovers] = useState<AdminHandover[]>([]);
  const [cashPending, setCashPending] = useState<AdminCashPendingDriver[]>([]);
  const [cashReceivedToday, setCashReceivedToday] = useState<
    { driverName: string | null; orderId: string; amount: number; timestamp: string }[]
  >([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [handoverAmount, setHandoverAmount] = useState<string>('');
  const [handoverDate, setHandoverDate] = useState<string>('');
  const [submittingHandover, setSubmittingHandover] = useState(false);

  useEffect(() => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    const todayString = `${year}-${month}-${day}`;
    setFromDate(todayString);
    setToDate(todayString);
    setHandoverDate(todayString);
  }, []);

  const partnerOptions = useMemo(
    () =>
      partners.map((partner) => ({
        id: partner.id,
        label: partner.full_name || partner.phone || partner.id,
      })),
    [partners]
  );

  const pendingAmount = useMemo(() => {
    if (!earnings) return 0;
    const totalCollected = earnings.summary.totalCollected;
    const totalHandedOver = handovers.reduce((sum, entry) => sum + entry.amount, 0);
    return totalCollected - totalHandedOver;
  }, [earnings, handovers]);

  const handleLoad = async () => {
    if (!selectedPartnerId || !fromDate || !toDate) {
      setError('Select partner and date range');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const earningsResult = await fetchAdminEarnings({
        partnerId: selectedPartnerId,
        from: fromDate,
        to: toDate,
      });
      if (!earningsResult.success || !earningsResult.data) {
        setError(earningsResult.error?.message || 'Failed to fetch earnings');
        setLoading(false);
        return;
      }
      setEarnings(earningsResult.data);

      const handoversResult = await fetchAdminHandovers({
        from: fromDate,
        to: toDate,
        partnerId: selectedPartnerId,
      });
      if (!handoversResult.success || !handoversResult.data) {
        setError(handoversResult.error?.message || 'Failed to fetch handovers');
        setLoading(false);
        return;
      }
      setHandovers(handoversResult.data.handovers);

      const cashPendingResult = await fetchAdminCashPending();
      if (cashPendingResult.success && cashPendingResult.data) {
        setCashPending(cashPendingResult.data.drivers);
      }
    } catch (err: any) {
      setError(err?.message || 'Unexpected error');
    } finally {
      setLoading(false);
    }
  };

  const handleRecordHandover = async () => {
    if (!selectedPartnerId || !handoverAmount || !handoverDate) {
      setError('Provide partner, amount and date');
      return;
    }

    const amountNumber = Number(handoverAmount);
    if (!Number.isFinite(amountNumber) || amountNumber <= 0) {
      setError('Amount must be a positive number');
      return;
    }

    setSubmittingHandover(true);
    setError(null);

    try {
      const result = await createAdminHandover({
        partnerId: selectedPartnerId,
        amount: amountNumber,
        forDate: handoverDate,
      });

      if (!result.success) {
        setError(result.error?.message || 'Failed to record handover');
        setSubmittingHandover(false);
        return;
      }

      await handleLoad();
      setHandoverAmount('');
    } catch (err: any) {
      setError(err?.message || 'Unexpected error');
    } finally {
      setSubmittingHandover(false);
    }
  };

  const handleExport = () => {
    if (!handovers.length) {
      setError('No handovers to export');
      return;
    }

    const header = ['Handover ID', 'Partner ID', 'Amount', 'For Date', 'Created At'];
    const rows = handovers.map((h) => [
      h.id,
      h.partnerId,
      h.amount.toString(),
      h.forDate,
      h.createdAt || '',
    ]);
    const csv = [header, ...rows].map((line) => line.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'cash-handovers.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-3">
        <div className="flex flex-col">
          <span className="text-xs font-semibold text-slate-400">Delivery Partner</span>
          <select
            className="mt-1 rounded-lg border border-slate-300 px-2 py-1 text-xs text-slate-800 focus:border-indigo-500 focus:outline-none"
            value={selectedPartnerId}
            onChange={(e) => setSelectedPartnerId(e.target.value)}
          >
            <option value="">Select partner</option>
            {partnerOptions.map((partner) => (
              <option key={partner.id} value={partner.id}>
                {partner.label}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col">
          <span className="text-xs font-semibold text-slate-400">From</span>
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="mt-1 rounded-lg border border-slate-300 px-2 py-1 text-xs text-slate-800 focus:border-indigo-500 focus:outline-none"
          />
        </div>
        <div className="flex flex-col">
          <span className="text-xs font-semibold text-slate-400">To</span>
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className="mt-1 rounded-lg border border-slate-300 px-2 py-1 text-xs text-slate-800 focus:border-indigo-500 focus:outline-none"
          />
        </div>
        <button
          type="button"
          className="rounded-full bg-indigo-500 px-3 py-1 text-xs font-semibold text-white hover:bg-indigo-600"
          onClick={handleLoad}
          disabled={loading}
        >
          {loading ? 'Loading...' : 'Load'}
        </button>
        <button
          type="button"
          className="rounded-full bg-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-300"
          onClick={handleExport}
        >
          Export CSV
        </button>
      </div>

      {earnings && (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="rounded-2xl bg-indigo-500/90 p-3 text-white shadow">
            <p className="text-[11px] uppercase tracking-wide">Total Collected</p>
            <p className="mt-1 text-xl font-bold">₹{earnings.summary.totalCollected.toFixed(2)}</p>
          </div>
          <div className="rounded-2xl bg-slate-900/90 p-3 text-slate-100 shadow">
            <p className="text-[11px] uppercase tracking-wide">Pickup Collected</p>
            <p className="mt-1 text-xl font-bold">₹{earnings.summary.pickupCollected.toFixed(2)}</p>
          </div>
          <div className="rounded-2xl bg-slate-900/90 p-3 text-slate-100 shadow">
            <p className="text-[11px] uppercase tracking-wide">Delivery Collected</p>
            <p className="mt-1 text-xl font-bold">₹{earnings.summary.deliveryCollected.toFixed(2)}</p>
          </div>
          <div className="rounded-2xl bg-slate-900/90 p-3 text-slate-100 shadow md:col-span-3">
            <p className="text-[11px] uppercase tracking-wide">Pending</p>
            <p className="mt-1 text-xl font-bold">₹{pendingAmount.toFixed(2)}</p>
          </div>
        </div>
      )}

      {cashPending.length > 0 && (
        <div className="mt-4 rounded-2xl bg-white p-3 text-xs text-slate-900 shadow">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
            Driver Cash Pending
          </p>
          <div className="mt-2 space-y-2">
            {cashPending.map((driver) => (
              <div key={driver.driverId} className="rounded-xl border border-slate-200 p-2">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold">
                      {driver.driverName || driver.driverId}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {driver.orders.length} orders pending
                    </p>
                  </div>
                  <p className="text-sm font-bold">
                    ₹{driver.totalPending.toFixed(2)}
                  </p>
                </div>
                <div className="mt-2 divide-y divide-slate-100 rounded-lg border border-slate-100 bg-slate-50/60">
                  {driver.orders.map((order) => (
                    <div key={order.transactionId} className="flex items-center justify-between px-2 py-1.5">
                      <div>
                        <p className="text-[11px] font-mono">#{order.orderId}</p>
                        <p className="text-[11px] text-slate-500">
                          Pending ₹{order.amount.toFixed(2)}
                        </p>
                      </div>
                      <button
                        type="button"
                        className="rounded-full bg-emerald-500 px-2 py-1 text-[11px] font-semibold text-white hover:bg-emerald-600"
                        onClick={async () => {
                          try {
                            const result = await transferCashTransaction(order.transactionId);
                            if (result.success && result.transaction) {
                              setCashPending((current) =>
                                current
                                  .map((d) => {
                                    if (d.driverId !== driver.driverId) return d;
                                    const remainingOrders = d.orders.filter(
                                      (o) => o.transactionId !== order.transactionId
                                    );
                                    const remainingTotal =
                                      d.totalPending - order.amount;
                                    return {
                                      ...d,
                                      orders: remainingOrders,
                                      totalPending: remainingTotal > 0 ? remainingTotal : 0,
                                    };
                                  })
                                  .filter((d) => d.orders.length > 0)
                              );

                              setCashReceivedToday((previous) => [
                                {
                                  driverName: driver.driverName || driver.driverId,
                                  orderId: order.orderId,
                                  amount: order.amount,
                                  timestamp: result.transaction.transferTime || new Date().toISOString(),
                                },
                                ...previous,
                              ]);
                            }
                          } catch {
                          }
                        }}
                      >
                        Receive Cash
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {cashReceivedToday.length > 0 && (
        <div className="mt-4 rounded-2xl bg-white p-3 text-xs text-slate-900 shadow">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
            Cash Received Today
          </p>
          <div className="mt-2 max-h-56 overflow-y-auto divide-y divide-slate-100">
            {cashReceivedToday.map((entry, index) => (
              <div key={`${entry.orderId}-${index}`} className="flex items-center justify-between py-1.5">
                <div>
                  <p className="text-[11px] font-mono">#{entry.orderId}</p>
                  <p className="text-[11px] text-slate-500">
                    {entry.driverName}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[11px] font-semibold">
                    ₹{entry.amount.toFixed(2)}
                  </p>
                  <p className="text-[11px] text-slate-400">
                    {new Date(entry.timestamp).toLocaleTimeString('en-IN', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="rounded-2xl bg-slate-900/90 p-3 text-xs text-slate-100 shadow">
        <p className="text-[11px] font-semibold uppercase tracking-wide">Record Handover</p>
        <div className="mt-2 flex flex-wrap items-end gap-3">
          <div className="flex flex-col">
            <span className="text-[11px] text-slate-400">Amount</span>
            <input
              type="number"
              value={handoverAmount}
              onChange={(e) => setHandoverAmount(e.target.value)}
              className="mt-1 w-32 rounded-lg border border-slate-600 bg-slate-950 px-2 py-1 text-xs text-slate-50 focus:border-indigo-500 focus:outline-none"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] text-slate-400">For Date</span>
            <input
              type="date"
              value={handoverDate}
              onChange={(e) => setHandoverDate(e.target.value)}
              className="mt-1 rounded-lg border border-slate-600 bg-slate-950 px-2 py-1 text-xs text-slate-50 focus:border-indigo-500 focus:outline-none"
            />
          </div>
          <button
            type="button"
            className="rounded-full bg-emerald-500 px-3 py-1 text-xs font-semibold text-white hover:bg-emerald-600"
            onClick={handleRecordHandover}
            disabled={submittingHandover}
          >
            {submittingHandover ? 'Saving...' : 'Save Handover'}
          </button>
        </div>
      </div>

      <div className="rounded-2xl bg-slate-900/90 p-3 text-xs text-slate-100 shadow">
        <p className="text-[11px] font-semibold uppercase tracking-wide">Handovers</p>
        <div className="mt-2 overflow-x-auto">
          <table className="min-w-full text-left text-[11px]">
            <thead className="border-b border-slate-700 text-slate-400">
              <tr>
                <th className="px-2 py-1">ID</th>
                <th className="px-2 py-1">Amount</th>
                <th className="px-2 py-1">For Date</th>
                <th className="px-2 py-1">Created At</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {handovers.map((h) => (
                <tr key={h.id}>
                  <td className="px-2 py-1 font-mono">{h.id}</td>
                  <td className="px-2 py-1">₹{h.amount.toFixed(2)}</td>
                  <td className="px-2 py-1">{h.forDate}</td>
                  <td className="px-2 py-1">
                    {h.createdAt
                      ? new Date(h.createdAt).toLocaleString('en-IN', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })
                      : ''}
                  </td>
                </tr>
              ))}
              {!handovers.length && (
                <tr>
                  <td colSpan={4} className="px-2 py-3 text-center text-slate-500">
                    No handovers recorded for this range.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {error && (
        <div className="rounded-2xl bg-red-500/10 px-3 py-2 text-xs text-red-400">
          {error}
        </div>
      )}
    </div>
  );
};

export default EarningsPanel;
