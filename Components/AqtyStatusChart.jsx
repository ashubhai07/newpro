'use client';
import { useEffect, useState } from 'react';
import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

const COLORS = ['#ef4444', '#facc15', '#10b981']; // red, yellow, green

export default function AqtyStatusChart() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const storedComponents = JSON.parse(localStorage.getItem('components')) || [];

    const statusCounts = {
      'Low Stock': 0,
      'Near Alert': 0,
      'Sufficient': 0
    };

    storedComponents.forEach(comp => {
      const lqty = parseInt(comp.Lqty);
      const aqty = parseInt(comp.Aqty);

      if (isNaN(lqty) || isNaN(aqty)) return;

      if (lqty <= aqty) {
        statusCounts['Low Stock']++;
      } else if (lqty <= aqty + 10) {
        statusCounts['Near Alert']++;
      } else {
        statusCounts['Sufficient']++;
      }
    });

    const result = Object.entries(statusCounts).map(([status, count]) => ({
      status,
      count
    }));

    setData(result);
  }, []);

  if (data.length === 0) {
    return <p className="text-gray-500 text-sm">No status data to show.</p>;
  }

  return (
    <div className="w-full h-[400px]">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="count"
            nameKey="status"
            cx="50%"
            cy="50%"
            outerRadius={120}
            label={({ status, percent }) =>
              `${status} (${(percent * 100).toFixed(0)}%)`
            }
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
