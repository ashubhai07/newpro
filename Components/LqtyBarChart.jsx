'use client';
import { useEffect, useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';

export default function LqtyBarChart() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const storedComponents = JSON.parse(localStorage.getItem('components')) || [];

    const buckets = {
      '0-50': 0,
      '51-100': 0,
      '101-200': 0,
      '201-500': 0,
      '501-1000': 0,
      '1001-5000': 0,
      '>5000': 0
    };

    storedComponents.forEach(comp => {
      const lqty = parseInt(comp.Lqty);
      if (isNaN(lqty)) return;

      if (lqty <= 50) buckets['0-50']++;
      else if (lqty <= 100) buckets['51-100']++;
      else if (lqty <= 200) buckets['101-200']++;
      else if (lqty <= 500) buckets['201-500']++;
      else if (lqty <= 1000) buckets['501-1000']++;
      else if (lqty <= 5000) buckets['1001-5000']++;
      else buckets['>5000']++;
    });

    const formatted = Object.entries(buckets).map(([range, count]) => ({ range, count }));
    setData(formatted);
  }, []);

  if (data.length === 0) {
    return <p className="text-gray-500 text-sm">No stock data available.</p>;
  }

  return (
    <div className="w-full h-[400px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 60 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="range" angle={-45} textAnchor="end" interval={0} />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="count" fill="#60a5fa" name="Component Count" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
