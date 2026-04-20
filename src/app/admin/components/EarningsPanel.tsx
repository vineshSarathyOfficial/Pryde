"use client"

import React, { useEffect, useMemo, useState } from 'react';
import { UserProfile } from '../../services/userService';
import { transferCashTransaction } from '../services/cashPendingService';
import { AdminCashReconciliationResponse, fetchAdminCashReconciliation } from '../services/cashReconciliationService';

interface EarningsPanelProps {
  partners: UserProfile[];
}

const EarningsPanel: React.FC<EarningsPanelProps> = ({ partners }) => {
  const [fromDate, setFromDate] = useState<string>('');
  const [toDate, setToDate] = useState<string>('');
  const [driverFilterId, setDriverFilterId] = useState<string>('');
  const [data, setData] = useState<AdminCashReconciliationResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    const todayString = `${year}-${month}-${day}`;
    setFromDate(todayString);
    setToDate(todayString);
  }, []);

  const deliveryPartnerOptions = useMemo(
    () =>
      partners.map((partner) => ({
        id: partner.id,
        label: partner.full_name || partner.phone || partner.id,
      })),
    [partners]
  );

  const handleLoad = async (nextFrom?: string, nextTo?: string, nextDriverId?: string) => {
    const effectiveFrom = nextFrom ?? fromDate;
    const effectiveTo = nextTo ?? toDate;
    const effectiveDriverId = nextDriverId ?? driverFilterId;

    if (!effectiveFrom || !effectiveTo) {
      setError('Select date range');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await fetchAdminCashReconciliation({
        from: effectiveFrom,
        to: effectiveTo,
        driverId: effectiveDriverId || undefined,
      });
      if (!result.success || !result.data) {
        setError(result.error?.message || 'Failed to fetch cash reconciliation');
        return;
      }
      setData(result.data);
    } catch (err: any) {
      setError(err?.message || 'Unexpected error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (fromDate && toDate) {
      void handleLoad(fromDate, toDate, driverFilterId);
    }
  }, [fromDate, toDate]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-3">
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
        <div className="flex flex-col">
          <span className="text-xs font-semibold text-slate-400">Delivery Partner</span>
          <select
            className="mt-1 rounded-lg border border-slate-300 px-2 py-1 text-xs text-slate-800 focus:border-indigo-500 focus:outline-none"
            value={driverFilterId}
            onChange={(e) => {
              const next = e.target.value;
              setDriverFilterId(next);
              void handleLoad(fromDate, toDate, next);
            }}
          >
            <option value="">All</option>
            {deliveryPartnerOptions.map((partner) => (
              <option key={partner.id} value={partner.id}>
                {partner.label}
              </option>
            ))}
          </select>
        </div>
        <button
          onClick={() => void handleLoad()}
          disabled={loading || !fromDate || !toDate}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50"
        >
          {loading ? 'Loading...' : 'Load Data'}
        </button>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      {data && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
              Total Cash Collected
            </p>
            <p className="mt-1 text-lg font-bold text-gray-900">
              ₹{(
  data.summary.totalCollected - data.summary.pendingTotal
).toFixed(2)}
            </p>
            <p className="mt-1 text-xs text-gray-500">
              Pending: ₹{data.summary.pendingTotal.toFixed(2)}
            </p>
          </div>
        </div>
      )}

      <div className="mt-6">
        <h3 className="text-lg font-semibold text-gray-900">Pending Cash</h3>
        {!loading && data && data.pending.rows.length === 0 && (
          <p className="mt-2 text-sm text-gray-600">No pending cash for this range.</p>
        )}
        <div className="mt-3 space-y-2">
          {data?.pending.rows.map((row) => (
            <div key={row.transactionId} className="rounded-lg border border-gray-200 bg-white p-3 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-gray-900">
                    {row.collector.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    #{row.orderId} {row.order?.cash_payment_type ? `• ${row.order.cash_payment_type}` : ''}
                  </p>
                  <p className="text-xs text-gray-500">
                    {row.order?.receiver_address || ''}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-bold text-gray-900">
                    ₹{row.amount.toFixed(2)}
                  </p>
                  <button
                    type="button"
                    onClick={async () => {
                      await transferCashTransaction(row.transactionId);
                      await handleLoad();
                    }}
                    className="rounded-md bg-emerald-600 px-3 py-1 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
                    disabled={loading}
                  >
                    Receive
                  </button>
                </div>
              </div>
              <div className="mt-2 text-[11px] text-gray-500">
                {row.paymentTime
                  ? new Date(row.paymentTime).toLocaleString('en-IN', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })
                  : ''}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EarningsPanel;
