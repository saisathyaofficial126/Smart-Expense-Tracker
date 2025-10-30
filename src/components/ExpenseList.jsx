// src/components/ExpenseList.jsx
import React from "react";
import { fmtINR } from "../Utils/helpers";

export default function ExpenseList({ expenses, onDelete }) {
  return (
    <div className="bg-white rounded-2xl shadow">
      <h2 className="p-4 font-semibold border-b">Expenses ({expenses.length})</h2>
      <ul className="divide-y">
        {expenses.length === 0 && <li className="p-4 text-slate-500">No expenses</li>}
        {expenses.map(e => (
          <li key={e.id} className="p-4 flex justify-between items-center">
            <div>
              <span className="font-bold">{fmtINR(e.amount)}</span> · {e.category} · {e.date}
              {e.note && <div className="text-sm text-slate-600">{e.note}</div>}
            </div>
            <button onClick={()=>onDelete(e.id)} className="text-red-600">Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
