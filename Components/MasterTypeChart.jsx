'use client';
import { useEffect, useState } from 'react';
import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

const COLORS = [
  '#10b981', '#f97316', '#6366f1', '#ef4444', '#eab308'
];

export default function MasterTypeChart() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const storedMaster = JSON.parse(localStorage.getItem('masterRecords')) || [];

    const typeCounts = {};
    storedMaster.forEach(record => {
      const type = record.type;
      if (type) {
        typeCounts[type] = (typeCounts[type] || 0) + 1;
      }
    });

    const formatted = Object.entries(typeCounts).map(([type, count]) => ({
      type,
      count
    }));

    setData(formatted);
  }, []);

  if (data.length === 0) {
    return <p className="text-gray-500 text-sm">No master record data found.</p>;
  }

  return (
    <div className="w-full overflow-x-auto">
      <div className="min-w-[320px] h-[400px] mx-auto">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="count"
              nameKey="type"
              cx="50%"
              cy="50%"
              outerRadius={130}
              labelLine={true}
              label={({ type, percent }) =>
                `${type} (${(percent * 100).toFixed(0)}%)`
              }
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend layout="horizontal" verticalAlign="bottom" align="center" />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
