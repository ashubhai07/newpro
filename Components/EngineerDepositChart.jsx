'use client';
import { useEffect, useState } from 'react';
import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

const COLORS = [
  '#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6',
  '#3b82f6', '#14b8a6', '#f97316', '#84cc16', '#e879f9'
];

export default function EngineerDepositChart() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const storedDeposits = JSON.parse(localStorage.getItem('depositRecords')) || [];

    const usageCount = {};

    storedDeposits.forEach(record => {
      const eng = record.Engn;
      if (eng) {
        usageCount[eng] = (usageCount[eng] || 0) + 1;
      }
    });

    const formatted = Object.entries(usageCount).map(([engineer, count]) => ({
      engineer,
      count
    }));

    setData(formatted);
  }, []);

  if (data.length === 0) {
    return <p className="text-gray-500 text-sm">No deposit data available.</p>;
  }

  return (
    <div className="w-full h-[400px]">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="count"
            nameKey="engineer"
            cx="50%"
            cy="50%"
            outerRadius={130}
            label={({ engineer, percent }) =>
              `${engineer} (${(percent * 100).toFixed(0)}%)`
            }
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend verticalAlign="bottom" />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
