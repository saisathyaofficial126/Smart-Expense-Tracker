// src/components/Filters.jsx
import React from "react";
import { CATEGORIES } from "../Utils/helpers";

export default function Filters({ filter, setFilter }) {
  return (
    <div className="bg-white p-4 rounded-2xl shadow space-y-3">
      <h2 className="font-semibold text-lg">Filters</h2>

      <select value={filter.category} onChange={e=>setFilter(f=>({...f, category: e.target.value}))} className="border px-2 py-1 rounded w-full">
        <option>All</option>
        {CATEGORIES.map(c => <option key={c}>{c}</option>)}
      </select>

      <input type="date" value={filter.dateFrom} onChange={e=>setFilter(f=>({...f, dateFrom: e.target.value}))} className="border px-2 py-1 rounded w-full"/>
      <input type="date" value={filter.dateTo} onChange={e=>setFilter(f=>({...f, dateTo: e.target.value}))} className="border px-2 py-1 rounded w-full"/>

      <input type="text" value={filter.search} onChange={e=>setFilter(f=>({...f, search: e.target.value}))} placeholder="Search notes" className="border px-2 py-1 rounded w-full"/>

      <select value={filter.sortBy} onChange={e=>setFilter(f=>({...f, sortBy: e.target.value}))} className="border px-2 py-1 rounded w-full">
        <option value="recent">Most Recent</option>
        <option value="oldest">Oldest</option>
        <option value="high">Highest</option>
        <option value="low">Lowest</option>
      </select>
    </div>
  );
}
