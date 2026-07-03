"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Loader2, AlertCircle, CheckCircle } from "lucide-react";
import { OrderData, saveOrderDeatils } from "../../services/orderService";
import { generatePrydeID } from "../../utils/utils";
import { getUsers, UserProfile } from "../../services/userService";

const CreateOrderPage = () => {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    const storedTheme =
      typeof window !== "undefined"
        ? window.localStorage.getItem("admin-theme")
        : null;
    if (storedTheme === "dark" || storedTheme === "light") {
      setTheme(storedTheme);
    }

    const fetchUsers = async () => {
      try {
        const result = await getUsers();
        if (result.data) {
          setUsers(result.data);
        }
      } catch (err) {
        console.error("Failed to load users:", err);
      } finally {
        setLoadingUsers(false);
      }
    };
    fetchUsers();
  }, []);

  const isDark = theme === "dark";

  const initialFormData: OrderData = {
    id: "",
    pickup_location: "",
    delivery_location: "",
    sender_name: "",
    sender_phone: "",
    sender_address: "",
    receiver_name: "",
    receiver_phone: "",
    receiver_address: "",
    package_type: "",
    package_weight_category: "",
    package_weight: 0,
    package_dimension_lwh: { length: 0, width: 0, height: 0, weight: 0 },
    package_dimension_ft: { feet: 0, inch: 0, weight: 0 },
    package_measure_unit: "kg",
    package_contains: "",
    package_value: 0,
    schedule_pickup_date: new Date(),
    schedule_pickup_option: "Standard",
    delivery_option: "Standard",
    payment_method: "Cash",
    transaction_id: "",
    status: "yetToPickUp",
    user_id: null,
    isSecured: false,
    amount: 0,
    need_cover: false,
    cover_options: "",
    cash_payment_type: "COD",
    pickupZoneId: "",
    deliveryZoneId: "",
  };

  const [formData, setFormData] = useState<OrderData>(initialFormData);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value, type } = e.target as HTMLInputElement;
    const val =
      type === "checkbox"
        ? (e.target as HTMLInputElement).checked
        : name === "schedule_pickup_date"
        ? new Date(value)
        : value;
    setFormData((prevData) => ({
      ...prevData,
      [name]: val,
    }));
  };

  const handleUserChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedUserId = e.target.value;
    const selectedUser = users.find((u) => u.id === selectedUserId);
    setFormData((prevData) => ({
      ...prevData,
      user_id: selectedUserId || null,
      sender_name: selectedUser?.full_name || prevData.sender_name,
      sender_phone: selectedUser?.phone || (selectedUser?.mobile ? String(selectedUser.mobile) : prevData.sender_phone),
    }));
  };

  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: parseFloat(value) || 0,
    }));
  };

  const handleDimensionChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    unit: "lwh" | "ft",
  ) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [`package_dimension_${unit}`]: {
        ...prevData[`package_dimension_${unit}`],
        [name]: parseFloat(value) || 0,
      },
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitLoading(true);
    setStatusMessage(null);

    if (!formData.user_id) {
      setStatusMessage({
        type: "error",
        text: "Please select an associated customer user.",
      });
      setSubmitLoading(false);
      return;
    }

    try {
      const orderID = generatePrydeID().toString();
      const payload: OrderData = {
        ...formData,
        id: orderID,
        transaction_id: formData.transaction_id || `${orderID}_Cash`,
        schedule_pickup_date: formData.schedule_pickup_date instanceof Date
          ? formData.schedule_pickup_date
          : new Date(formData.schedule_pickup_date),
      };

      const response = await saveOrderDeatils(payload);

      if (response.success) {
        setStatusMessage({
          type: "success",
          text: `Order ${orderID} created successfully!`,
        });
        setFormData(initialFormData);
      } else {
        setStatusMessage({
          type: "error",
          text: response.error?.message || "Failed to create order. Verify that sender and receiver addresses include a valid 6-digit India pincode.",
        });
      }
    } catch (err: any) {
      console.error("Submit error:", err);
      setStatusMessage({
        type: "error",
        text: err.message || "An unexpected error occurred during submission.",
      });
    } finally {
      setSubmitLoading(false);
    }
  };

  const inputClass = `mt-1.5 block w-full px-4 py-2.5 border rounded-2xl text-xs font-semibold outline-none transition focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 ${
    isDark
      ? "bg-slate-950 border-slate-900 text-slate-100 placeholder:text-slate-500"
      : "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400"
  }`;

  const labelClass = `block text-xs font-bold uppercase tracking-wider ${
    isDark ? "text-slate-400" : "text-slate-550 text-slate-500"
  }`;

  const sectionHeadingClass = `mb-4 pb-2 border-b text-sm font-bold uppercase tracking-wider ${
    isDark ? "text-emerald-400 border-slate-900" : "text-emerald-700 border-slate-100"
  }`;

  return (
    <div className={`min-h-screen p-6 transition-colors duration-300 relative overflow-y-auto ${
      isDark ? "bg-slate-950 text-white" : "bg-slate-50 text-slate-900"
    }`}>
      {/* Decorative gradient background */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-emerald-500/5 dark:bg-emerald-500/10 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-4xl z-10 space-y-6">
        {/* Back Link */}
        <Link href="/admin">
          <button className={`inline-flex items-center gap-2 text-xs font-bold transition-all px-3 py-1.5 rounded-xl border ${
            isDark
              ? "border-slate-900 bg-slate-900/50 hover:bg-slate-900 text-slate-300"
              : "border-slate-200 bg-white hover:bg-slate-50 text-slate-650 text-slate-600 shadow-xs"
          }`}>
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </button>
        </Link>

        {/* Form Box */}
        <div className={`border p-6 shadow-2xl rounded-[32px] transition ${
          isDark ? "bg-slate-900/30 border-slate-900/60 backdrop-blur-md" : "bg-white border-slate-200"
        }`}>
          <h1 className={`mb-6 text-2xl font-black tracking-tight ${isDark ? "text-white" : "text-black"}`}>
            Create New Order
          </h1>

          {statusMessage && (
            <div className={`mb-6 p-4 rounded-2xl flex items-start gap-3 border text-xs font-semibold ${
              statusMessage.type === "success"
                ? isDark
                  ? "bg-emerald-950/30 border-emerald-900/60 text-emerald-400"
                  : "bg-emerald-50 border-emerald-100 text-emerald-700"
                : isDark
                  ? "bg-red-950/30 border-red-900/60 text-red-400"
                  : "bg-red-50 border-red-100 text-red-700"
            }`}>
              {statusMessage.type === "success" ? (
                <CheckCircle className="h-5 w-5 shrink-0 text-emerald-500" />
              ) : (
                <AlertCircle className="h-5 w-5 shrink-0 text-red-500" />
              )}
              <div>
                <p className="font-bold">{statusMessage.type === "success" ? "Success" : "Error"}</p>
                <p className="mt-1 opacity-90">{statusMessage.text}</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Customer Association */}
            <div className="col-span-full space-y-4">
              <h3 className={sectionHeadingClass}>Customer Association</h3>
              
              <div>
                <label htmlFor="user_id" className={labelClass}>
                  Associated Customer / User
                </label>
                {loadingUsers ? (
                  <div className="flex items-center gap-2 mt-2 text-xs text-slate-400">
                    <Loader2 className="h-4 w-4 animate-spin text-emerald-500" />
                    Loading users...
                  </div>
                ) : (
                  <select
                    name="user_id"
                    id="user_id"
                    value={formData.user_id || ""}
                    onChange={handleUserChange}
                    className={inputClass}
                    required
                  >
                    <option value="">Select a user</option>
                    {users.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.full_name || "Unnamed"} ({u.role || "user"} · {u.phone || u.mobile || "No phone"})
                      </option>
                    ))}
                  </select>
                )}
                <p className="mt-1.5 text-[10px] text-slate-500 font-medium">
                  Associated user profiles in Pryde. Selecting a profile will auto-populate Sender Name and Sender Phone (which you can still edit).
                </p>
              </div>
            </div>

            {/* Sender Details */}
            <div className="space-y-4">
              <h3 className={sectionHeadingClass}>Sender Details</h3>
              
              <div>
                <label htmlFor="sender_name" className={labelClass}>
                  Sender Name
                </label>
                <input
                  type="text"
                  name="sender_name"
                  id="sender_name"
                  value={formData.sender_name}
                  onChange={handleChange}
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label htmlFor="sender_phone" className={labelClass}>
                  Sender Phone
                </label>
                <input
                  type="text"
                  name="sender_phone"
                  id="sender_phone"
                  value={formData.sender_phone}
                  onChange={handleChange}
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label htmlFor="sender_address" className={labelClass}>
                  Sender Address
                </label>
                <textarea
                  name="sender_address"
                  id="sender_address"
                  value={formData.sender_address}
                  onChange={handleChange}
                  rows={2}
                  className={inputClass}
                  required
                ></textarea>
                <p className="mt-1 text-[10px] text-slate-500 font-medium">
                  Must include a valid 6-digit India pincode (e.g. 600019) for zone mapping.
                </p>
              </div>

              <div>
                <label htmlFor="pickup_location" className={labelClass}>
                  Pickup Location (Instructions / Details)
                </label>
                <textarea
                  name="pickup_location"
                  id="pickup_location"
                  value={formData.pickup_location}
                  onChange={handleChange}
                  rows={2}
                  className={inputClass}
                  required
                ></textarea>
              </div>
            </div>

            {/* Receiver Details */}
            <div className="space-y-4">
              <h3 className={sectionHeadingClass}>Receiver Details</h3>

              <div>
                <label htmlFor="receiver_name" className={labelClass}>
                  Receiver Name
                </label>
                <input
                  type="text"
                  name="receiver_name"
                  id="receiver_name"
                  value={formData.receiver_name}
                  onChange={handleChange}
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label htmlFor="receiver_phone" className={labelClass}>
                  Receiver Phone
                </label>
                <input
                  type="text"
                  name="receiver_phone"
                  id="receiver_phone"
                  value={formData.receiver_phone}
                  onChange={handleChange}
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label htmlFor="receiver_address" className={labelClass}>
                  Receiver Address
                </label>
                <textarea
                  name="receiver_address"
                  id="receiver_address"
                  value={formData.receiver_address}
                  onChange={handleChange}
                  rows={2}
                  className={inputClass}
                  required
                ></textarea>
                <p className="mt-1 text-[10px] text-slate-500 font-medium">
                  Must include a valid 6-digit India pincode (e.g. 600002) for zone mapping.
                </p>
              </div>

              <div>
                <label htmlFor="delivery_location" className={labelClass}>
                  Delivery Location (Instructions / Details)
                </label>
                <textarea
                  name="delivery_location"
                  id="delivery_location"
                  value={formData.delivery_location}
                  onChange={handleChange}
                  rows={2}
                  className={inputClass}
                  required
                ></textarea>
              </div>
            </div>

            {/* Package Details */}
            <div className="col-span-full space-y-4">
              <h3 className={sectionHeadingClass}>Package Details</h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="package_type" className={labelClass}>
                    Package Type
                  </label>
                  <input
                    type="text"
                    name="package_type"
                    id="package_type"
                    value={formData.package_type}
                    onChange={handleChange}
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="package_weight_category" className={labelClass}>
                    Weight Category
                  </label>
                  <input
                    type="text"
                    name="package_weight_category"
                    id="package_weight_category"
                    value={formData.package_weight_category}
                    onChange={handleChange}
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="package_weight" className={labelClass}>
                    Package Weight
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      name="package_weight"
                      id="package_weight"
                      value={formData.package_weight}
                      onChange={handleNumberChange}
                      className={inputClass}
                      required
                    />
                    <select
                      name="package_measure_unit"
                      id="package_measure_unit"
                      value={formData.package_measure_unit}
                      onChange={handleChange}
                      className={inputClass}
                      style={{ maxWidth: "80px" }}
                    >
                      <option value="kg">kg</option>
                      <option value="lb">lb</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="package_contains" className={labelClass}>
                    Package Contains
                  </label>
                  <input
                    type="text"
                    name="package_contains"
                    id="package_contains"
                    value={formData.package_contains}
                    onChange={handleChange}
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="package_value" className={labelClass}>
                    Package Value
                  </label>
                  <input
                    type="number"
                    name="package_value"
                    id="package_value"
                    value={formData.package_value}
                    onChange={handleNumberChange}
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="amount" className={labelClass}>
                    Order Price Amount (₹)
                  </label>
                  <input
                    type="number"
                    name="amount"
                    id="amount"
                    value={formData.amount || ""}
                    onChange={handleNumberChange}
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="cash_payment_type" className={labelClass}>
                    Cash Payment Type
                  </label>
                  <select
                    name="cash_payment_type"
                    id="cash_payment_type"
                    value={formData.cash_payment_type || "COD"}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="COD">Cash on Delivery (COD)</option>
                    <option value="COP">Cash on Pickup (COP)</option>
                  </select>
                </div>
              </div>

              {/* Add-ons and Protections */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className={`p-4.5 rounded-2xl border flex flex-col justify-center ${
                  isDark ? "bg-slate-950 border-slate-900" : "bg-slate-50 border-slate-100"
                }`}>
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      name="isSecured"
                      id="isSecured"
                      checked={formData.isSecured || false}
                      onChange={handleChange}
                      className="h-4.5 w-4.5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500/20 cursor-pointer"
                    />
                    <label htmlFor="isSecured" className="text-xs font-bold uppercase tracking-wider text-slate-500 cursor-pointer">
                      Package Protection (Insurance)
                    </label>
                  </div>
                </div>

                <div className={`p-4.5 rounded-2xl border flex flex-col justify-center gap-3 ${
                  isDark ? "bg-slate-950 border-slate-900" : "bg-slate-50 border-slate-100"
                }`}>
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      name="need_cover"
                      id="need_cover"
                      checked={formData.need_cover || false}
                      onChange={handleChange}
                      className="h-4.5 w-4.5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500/20 cursor-pointer"
                    />
                    <label htmlFor="need_cover" className="text-xs font-bold uppercase tracking-wider text-slate-500 cursor-pointer">
                      Requires Envelope Cover
                    </label>
                  </div>

                  {formData.need_cover && (
                    <div className="transition-all">
                      <label htmlFor="cover_options" className={labelClass}>
                        Cover Options
                      </label>
                      <select
                        name="cover_options"
                        id="cover_options"
                        value={formData.cover_options || ""}
                        onChange={handleChange}
                        className={inputClass}
                      >
                        <option value="">Select an option</option>
                        <option value="Regular Envelope">Regular Envelope</option>
                        <option value="Bubble Wrap Envelope">Bubble Wrap Envelope</option>
                        <option value="Waterproof Sleeve">Waterproof Sleeve</option>
                      </select>
                    </div>
                  )}
                </div>
              </div>

              {/* LWH Dimensions */}
              <div className={`p-4 rounded-2xl border ${
                isDark ? "bg-slate-950 border-slate-900" : "bg-slate-50 border-slate-100"
              }`}>
                <h4 className={`text-xs font-bold uppercase tracking-wider mb-3 ${isDark ? "text-slate-305 text-slate-300" : "text-slate-700"}`}>
                  Package Dimensions (LWH)
                </h4>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="lwh_length" className={labelClass}>
                      Length
                    </label>
                    <input
                      type="number"
                      name="length"
                      id="lwh_length"
                      value={formData.package_dimension_lwh.length}
                      onChange={(e) => handleDimensionChange(e, "lwh")}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="lwh_width" className={labelClass}>
                      Width
                    </label>
                    <input
                      type="number"
                      name="width"
                      id="lwh_width"
                      value={formData.package_dimension_lwh.width}
                      onChange={(e) => handleDimensionChange(e, "lwh")}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="lwh_height" className={labelClass}>
                      Height
                    </label>
                    <input
                      type="number"
                      name="height"
                      id="lwh_height"
                      value={formData.package_dimension_lwh.height}
                      onChange={(e) => handleDimensionChange(e, "lwh")}
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>

              {/* FT Dimensions */}
              <div className={`p-4 rounded-2xl border ${
                isDark ? "bg-slate-950 border-slate-900" : "bg-slate-50 border-slate-100"
              }`}>
                <h4 className={`text-xs font-bold uppercase tracking-wider mb-3 ${isDark ? "text-slate-300" : "text-slate-700"}`}>
                  Package Dimensions (Feet/Inch)
                </h4>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="ft_feet" className={labelClass}>
                      Feet
                    </label>
                    <input
                      type="number"
                      name="feet"
                      id="ft_feet"
                      value={formData.package_dimension_ft.feet}
                      onChange={(e) => handleDimensionChange(e, "ft")}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="ft_inch" className={labelClass}>
                      Inch
                    </label>
                    <input
                      type="number"
                      name="inch"
                      id="ft_inch"
                      value={formData.package_dimension_ft.inch}
                      onChange={(e) => handleDimensionChange(e, "ft")}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="ft_weight" className={labelClass}>
                      Weight (ft)
                    </label>
                    <input
                      type="number"
                      name="weight"
                      id="ft_weight"
                      value={formData.package_dimension_ft.weight}
                      onChange={(e) => handleDimensionChange(e, "ft")}
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Schedule & Delivery Options */}
            <div className="col-span-full space-y-4">
              <h3 className={sectionHeadingClass}>Schedule & Delivery</h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="schedule_pickup_date" className={labelClass}>
                    Pickup Date
                  </label>
                  <input
                    type="date"
                    name="schedule_pickup_date"
                    id="schedule_pickup_date"
                    value={
                      formData.schedule_pickup_date instanceof Date
                        ? formData.schedule_pickup_date.toISOString().split("T")[0]
                        : new Date(formData.schedule_pickup_date).toISOString().split("T")[0]
                    }
                    onChange={handleChange}
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="schedule_pickup_option" className={labelClass}>
                    Pickup Option
                  </label>
                  <select
                    name="schedule_pickup_option"
                    id="schedule_pickup_option"
                    value={formData.schedule_pickup_option}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="Immediate">Immediate</option>
                    <option value="Standard">Standard</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="delivery_option" className={labelClass}>
                    Delivery Option
                  </label>
                  <select
                    name="delivery_option"
                    id="delivery_option"
                    value={formData.delivery_option}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="Express">Express</option>
                    <option value="Standard">Standard</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="payment_method" className={labelClass}>
                    Payment Method
                  </label>
                  <input
                    type="text"
                    name="payment_method"
                    id="payment_method"
                    value={formData.payment_method}
                    onChange={handleChange}
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="transaction_id" className={labelClass}>
                    Transaction ID
                  </label>
                  <input
                    type="text"
                    name="transaction_id"
                    id="transaction_id"
                    value={formData.transaction_id}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="status" className={labelClass}>
                    Order Status
                  </label>
                  <select
                    name="status"
                    id="status"
                    value={formData.status}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="yetToPickUp">Yet to Pick Up</option>
                    <option value="pickedUp">Picked Up</option>
                    <option value="delivered">Delivered</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="pickupZoneId" className={labelClass}>
                    Pickup Zone ID
                  </label>
                  <input
                    type="number"
                    name="pickupZoneId"
                    id="pickupZoneId"
                    value={formData.pickupZoneId || ""}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="e.g. 1"
                  />
                </div>

                <div>
                  <label htmlFor="deliveryZoneId" className={labelClass}>
                    Delivery Zone ID
                  </label>
                  <input
                    type="number"
                    name="deliveryZoneId"
                    id="deliveryZoneId"
                    value={formData.deliveryZoneId || ""}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="e.g. 5"
                  />
                </div>
              </div>
            </div>

            <div className="col-span-full pt-4">
              <button
                type="submit"
                disabled={submitLoading}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 hover:bg-emerald-500 py-4 text-xs font-bold text-white shadow-sm transition active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitLoading && <Loader2 className="h-4 w-4 animate-spin" />}
                {submitLoading ? "Creating Order..." : "Create Order"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateOrderPage;
