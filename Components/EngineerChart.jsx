'use client';
import { useEffect, useState } from 'react';
import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#3b82f6'];

export default function EngineerChart() {
  const [engineerStats, setEngineerStats] = useState([]);

  useEffect(() => {
    const storedComponents = JSON.parse(localStorage.getItem('components')) || [];

    const countByEngineer = {};
    storedComponents.forEach(comp => {
      const eng = comp.Engn;
      if (eng) {
        countByEngineer[eng] = (countByEngineer[eng] || 0) + 1;
      }
    });

    const result = Object.entries(countByEngineer).map(([engineer, count]) => ({
      engineer,
      count
    }));

    setEngineerStats(result);
  }, []);

  if (engineerStats.length === 0) {
    return <p className="text-sm text-gray-500">No data to display.</p>;
  }

  return (
    <div className="w-full h-96">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={engineerStats}
            dataKey="count"
            nameKey="engineer"
            cx="50%"
            cy="50%"
            outerRadius={130}
            label={({ engineer, percent }) =>
              `${engineer} (${(percent * 100).toFixed(0)}%)`
            }
          >
            {engineerStats.map((entry, index) => (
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
