// src/components/ExpenseForm.jsx
import React from "react";
import { CATEGORIES, todayISO, toISO, uid } from "../Utils/helpers";

export default function ExpenseForm({ onAdd }) {
  const [amount, setAmount] = React.useState("");
  const [category, setCategory] = React.useState(CATEGORIES[0]);
  const [date, setDate] = React.useState(todayISO());
  const [note, setNote] = React.useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const amt = Number(amount);
    if (!amt || amt <= 0) return alert("Enter valid amount");

    onAdd({
      id: uid(),
      amount: amt,
      category,
      date: toISO(date),
      note: note.trim()
    });

    setAmount("");
    setNote("");
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded-2xl shadow space-y-4">
      <h2 className="font-semibold text-lg">Add Expense</h2>
      <input type="number" value={amount} onChange={(e)=>setAmount(e.target.value)} placeholder="Amount ₹" required className="border px-2 py-1 mb-2 rounded w-full"/>
      <select value={category} onChange={(e)=>setCategory(e.target.value)} className="border px-2 py-1 mb-2 rounded w-full">
        {CATEGORIES.map(c => <option key={c}>{c}</option>)}
      </select>
      <input type="date" value={date} onChange={(e)=>setDate(e.target.value)} className="border px-2 py-1 rounded w-full"/>
      <input type="text" value={note} onChange={(e)=>setNote(e.target.value)} placeholder="Note" className="border px-2 py-1 mb-2 rounded w-full"/>
      <button type="submit" className="bg-slate-900 text-white px-4 py-2 rounded w-half">Add</button>
    </form>
  );
}
