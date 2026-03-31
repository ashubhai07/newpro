'use client';
import { useEffect, useState } from 'react';
import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

const COLORS = ['#60a5fa', '#34d399', '#fbbf24', '#f87171', '#c084fc'];

export default function EngineerEntryChart() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const storedMaster = JSON.parse(localStorage.getItem('masterRecords')) || [];

    const engineerCounts = {};
    storedMaster.forEach(record => {
      const eng = record.Engn;
      if (eng) {
        engineerCounts[eng] = (engineerCounts[eng] || 0) + 1;
      }
    });

    const formatted = Object.entries(engineerCounts).map(([engineer, count]) => ({
      engineer,
      count
    }));

    setData(formatted);
  }, []);

  if (data.length === 0) {
    return <p className="text-gray-500 text-sm">No entry logs found.</p>;
  }

  return (
    <div className="w-full overflow-x-auto">
      <div className="min-w-[320px] h-[400px] mx-auto">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="count"
              nameKey="engineer"
              cx="50%"
              cy="50%"
              outerRadius={130}
              labelLine={true}
              label={({ engineer, percent }) =>
                `${engineer} (${(percent * 100).toFixed(0)}%)`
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
