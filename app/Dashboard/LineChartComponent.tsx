"use client"; // Ini adalah Client Component

import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

const data = [
  { name: 'Jan', 'Penggunaan ': 4000 },
  { name: 'Feb', 'Penggunaan ': 3000 },
  { name: 'Mar', 'Penggunaan ': 2000 },
  { name: 'Apr', 'Penggunaan ': 2780 },
  { name: 'Mei', 'Penggunaan ': 1890 },
  { name: 'Jun', 'Penggunaan ': 2390 },
  { name: 'Jul', 'Penggunaan ': 3490 },
  { name: 'Agu', 'Penggunaan ': 2900 },
  { name: 'Sep', 'Penggunaan ': 3100 },
  { name: 'Okt', 'Penggunaan ': 3800 },
  { name: 'Nov', 'Penggunaan ': 4100 },
  { name: 'Des', 'Penggunaan ': 4500 },
];

export function LineChartComponent() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart
        data={data}
        margin={{
          top: 5,
          right: 30,
          left: 20,
          bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
        <XAxis dataKey="name" stroke="#6b7280" />
        <YAxis stroke="#6b7280" label={{ value: 'm³', angle: -90, position: 'insideLeft', fill: '#6b7280' }} />
        <Tooltip 
  contentStyle={{ 
    backgroundColor: '#ffffff', 
    borderColor: '#e0e0e0', 
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.05)'
  }}
  labelStyle={{ color: '#334155', fontWeight: 'bold' }}
  itemStyle={{ color: '#0f172a' }}
 // ...existing code...
  // GANTI BARIS FORMATTER DENGAN INI:
  formatter={(value: any, name?: string) => [`${value} m³`, name ?? '']}
/>
        <Legend wrapperStyle={{ paddingTop: '20px' }} />
        <Line 
          type="monotone" 
          dataKey="Penggunaan m³" 
          stroke="#1e69ff" 
          strokeWidth={2} 
          dot={{ r: 4 }} 
          activeDot={{ r: 6 }} 
        />
...existing code...
      </LineChart>
    </ResponsiveContainer>
  );
}