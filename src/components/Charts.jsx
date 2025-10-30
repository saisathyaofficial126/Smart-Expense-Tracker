// src/components/Charts.jsx
import React from "react";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";
import { fmtINR } from "../Utils/helpers";

export function CategoryChart({ data }) {
  const COLORS = data.map((_,i)=>`hsl(${(i*57)%360} 70% 50%)`);
  return (
    <ResponsiveContainer width="100%" height={250}>
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" label>
          {data.map((_,i)=><Cell key={i} fill={COLORS[i%COLORS.length]} />)}
        </Pie>
        <Tooltip formatter={v=>fmtINR(v)} />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function MonthlyChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3"/>
        <XAxis dataKey="month"/>
        <YAxis/>
        <Tooltip formatter={v=>fmtINR(v)}/>
        <Legend/>
        <Bar dataKey="total" fill="#2563eb" />
      </BarChart>
    </ResponsiveContainer>
  );
}
