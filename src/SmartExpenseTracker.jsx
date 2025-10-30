// src/SmartExpenseTracker.jsx
import React from "react";
import ExpenseForm from "./components/ExpenseForm";
import Filters from "./components/Filters";
import ExpenseList from "./components/ExpenseList";
import { CategoryChart, MonthlyChart } from "./components/Charts";
import { LS_KEY } from "./Utils/helpers";

export default function SmartExpenseTracker(){
  const [expenses,setExpenses] = React.useState([]);
  const [filter,setFilter] = React.useState({ category:"All", dateFrom:"", dateTo:"", search:"", sortBy:"recent" });

  // localStorage
  React.useEffect(()=>{
    const raw = localStorage.getItem(LS_KEY);
    if(raw) setExpenses(JSON.parse(raw));
  },[]);
  React.useEffect(()=>{
    localStorage.setItem(LS_KEY, JSON.stringify(expenses));
  },[expenses]);

  // add + delete
  function addExpense(e){ setExpenses(p=>[e,...p]); }
  function deleteExpense(id){ setExpenses(p=>p.filter(x=>x.id!==id)); }

  // filters (simple version)
  const filtered = expenses.filter(e=>{
    if(filter.category!=="All" && e.category!==filter.category) return false;
    if(filter.dateFrom && e.date<filter.dateFrom) return false;
    if(filter.dateTo && e.date>filter.dateTo) return false;
    if(filter.search && !e.note?.toLowerCase().includes(filter.search.toLowerCase())) return false;
    return true;
  });

  // charts data
  const categoryData = Object.entries(filtered.reduce((acc,e)=>{
    acc[e.category] = (acc[e.category]||0)+e.amount;
    return acc;
  },{})).map(([name,value])=>({name,value}));

  const monthlyData = Object.entries(filtered.reduce((acc,e)=>{
    const ym = e.date.slice(0,7);
    acc[ym] = (acc[ym]||0)+e.amount;
    return acc;
  },{})).map(([month,total])=>({month,total}));

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6 bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 min-h-screen">
      <div className="min-h-screen p-6 max-w-4xl mx-auto p-6 space-y-6 bg-gray-10">
      <h1 className="text-2xl font-bold">Smart Expense Tracker</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <ExpenseForm onAdd={addExpense}/>
        <Filters filter={filter} setFilter={setFilter}/>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <CategoryChart data={categoryData}/>
        <MonthlyChart data={monthlyData}/>
      </div>
      <ExpenseList expenses={filtered} onDelete={deleteExpense}/>
    </div>
    </div>
  );
}
