'use client';
import React, { useEffect, useState } from 'react';
import { getPartnerEarnings, PartnerEarningsResponse } from '../services';

interface EarningsState {
  loading: boolean;
  error: string | null;
  data: PartnerEarningsResponse | null;
}

const DeliveryPartnerEarningsPage = () => {
  const [earningsState, setEarningsState] = useState<EarningsState>({
    loading: false,
    error: null,
    data: null,
  });
  const [earningsFrom, setEarningsFrom] = useState<string>('');
  const [earningsTo, setEarningsTo] = useState<string>('');

  useEffect(() => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    const todayString = `${year}-${month}-${day}`;
    setEarningsFrom(todayString);
    setEarningsTo(todayString);
  }, []);

  const fetchEarnings = async (from?: string, to?: string) => {
    if (!from || !to) {
      setEarningsState((previous) => ({
        ...previous,
        error: 'Please select both start and end dates.',
      }));
      return;
    }

    try {
      setEarningsState((previous) => ({
        ...previous,
        loading: true,
        error: null,
        data: previous.data,
      }));

      const response = await getPartnerEarnings(from, to);

      setEarningsState({
        loading: false,
        error: null,
        data: response,
      });
    } catch (error: any) {
      setEarningsState({
        loading: false,
        error: error?.message || 'Unable to load earnings data',
        data: null,
      });
    }
  };

  const summaries = earningsState.data?.summaries ?? [];
  const trend = earningsState.data?.trend ?? [];

  return (
    <div className="p-4 font-sans bg-gray-50 min-h-screen">
      <div className="container mx-auto">
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold">Earnings</h1>
            <p className="text-sm text-gray-600">
              Track your pickup and delivery earnings by date range.
            </p>
          </div>
          <div className="flex flex-col items-start gap-2 md:flex-row md:items-center">
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="date"
                value={earningsFrom}
                onChange={(event) => {
                  const next = event.target.value;
                  setEarningsFrom(next);
                }}
                className="w-32 rounded-lg border border-gray-300 px-2 py-1 text-xs text-gray-800 focus:border-black focus:outline-none"
              />
              <span className="text-xs text-gray-500">to</span>
              <input
                type="date"
                value={earningsTo}
                onChange={(event) => {
                  const next = event.target.value;
                  setEarningsTo(next);
                }}
                className="w-32 rounded-lg border border-gray-300 px-2 py-1 text-xs text-gray-800 focus:border-black focus:outline-none"
              />
              <button
                type="button"
                disabled={!earningsFrom || !earningsTo || earningsState.loading}
                onClick={() => fetchEarnings(earningsFrom, earningsTo)}
                className={`rounded-lg px-3 py-1 text-xs font-semibold text-white ${
                  !earningsFrom || !earningsTo || earningsState.loading
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-black hover:bg-gray-900'
                }`}
              >
                OK
              </button>
            </div>
            <div className="text-xs">
              {earningsState.loading && (
                <span className="text-gray-500">Refreshing…</span>
              )}
              {earningsState.error && (
                <span className="text-red-600">{earningsState.error}</span>
              )}
            </div>
          </div>
        </div>

        <div className="mb-6 grid gap-4 md:grid-cols-2">
          {summaries.map((summary) => (
            <div
              key={summary.role}
              className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                {summary.role === 'pickup' ? 'As Pickup Partner' : 'As Delivery Partner'}
              </p>
              <div className="mt-2 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[11px] uppercase tracking-wide text-gray-400">
                    Today Collection
                  </p>
                  <p className="text-xl font-bold text-gray-900">
                    ₹{summary.today.commission.toFixed(2)}
                  </p>
                  <p className="text-[11px] text-gray-500">
                    {summary.today.orderCount} orders today
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[11px] uppercase tracking-wide text-gray-400">
                    Total Collection
                  </p>
                  <p className="text-xl font-bold text-gray-900">
                    ₹{summary.total.commission.toFixed(2)}
                  </p>
                  <p className="text-[11px] text-gray-500">
                    {summary.total.orderCount} total orders
                  </p>
                </div>
              </div>
              <div className="mt-3 flex justify-between text-xs text-gray-600">
                <span>Total Amount ₹{summary.total.deliveryFees.toFixed(2)}</span>
                <span>Tips ₹{summary.total.tips.toFixed(2)}</span>
              </div>
            </div>
          ))}
          {summaries.length === 0 && !earningsState.loading && !earningsState.error && (
            <div className="col-span-full rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-10 text-center text-gray-500">
              No earnings found for the selected date range.
            </div>
          )}
        </div>
{/* 
        {trend.length > 0 && (
          <div className="mb-6 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
            <p className="mb-2 text-sm font-semibold text-gray-900">
              Earnings Trend (Commission)
            </p>
            <div className="relative h-40 w-full overflow-x-auto">
              <div className="flex h-full items-end gap-2 min-w-full">
                {trend.map((point) => {
                  const pickupHeight = Math.round((point.pickupEarnings / maxTrendValue) * 100);
                  const deliveryHeight = Math.round((point.deliveryEarnings / maxTrendValue) * 100);

                  return (
                    <div
                      key={point.date}
                      className="flex flex-col items-center text-[10px] text-gray-500"
                    >
                      <div className="flex h-24 items-end gap-[3px]">
                        <div
                          style={{ height: `${pickupHeight}%` }}
                          className="w-3 rounded-t bg-blue-500"
                        />
                        <div
                          style={{ height: `${deliveryHeight}%` }}
                          className="w-3 rounded-t bg-emerald-500"
                        />
                      </div>
                      <span className="mt-1 whitespace-nowrap">
                        {new Date(point.date).toLocaleDateString('en-IN', {
                          month: 'short',
                          day: 'numeric',
                        })}
                      </span>
                    </div>
                  );
                })}
              </div>
              <div className="mt-3 flex items-center justify-end gap-4 text-[10px] text-gray-500">
                <div className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-blue-500" />
                  <span>Pickup</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span>Delivery</span>
                </div>
              </div>
            </div>
          </div>
        )} */}
      </div>
    </div>
  );
};

export default DeliveryPartnerEarningsPage;
