// src/utils/helpers.js
export const LS_KEY = "smart_expense_tracker_v1";
export const CATEGORIES = [
  "Food","Travel","Bills","Shopping","Entertainment","Health","Education","Others"
];

export const fmtINR = (n) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(Number(n || 0));

export const todayISO = () => new Date().toISOString().slice(0,10);
export const toISO = (d) => (d ? new Date(d).toISOString().slice(0,10) : "");

export const uid = () => (crypto?.randomUUID ? crypto.randomUUID() : `exp_${Date.now()}_${Math.random().toString(36).slice(2,8)}`);
