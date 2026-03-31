'use client';
import { useEffect, useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid, ResponsiveContainer
} from 'recharts';

export default function TopDepositedByQtyChart() {
  const [data, setData] = useState([]);
  const [chartLimit, setChartLimit] = useState(10); // default: top 10

  useEffect(() => {
    const depositRecords = JSON.parse(localStorage.getItem('depositRecords')) || [];

    const qtyByComponent = {};

    depositRecords.forEach(record => {
      const name = record.name;
      const qty = parseInt(record.depositQty, 10);
      if (!name || isNaN(qty)) return;

      qtyByComponent[name] = (qtyByComponent[name] || 0) + qty;
    });

    const formatted = Object.entries(qtyByComponent)
      .map(([name, totalQty]) => ({ name, totalQty }))
      .sort((a, b) => b.totalQty - a.totalQty)
      .slice(0, 10);

    setData(formatted);
  }, [chartLimit]); // re-run when limit changes

  if (data.length === 0) {
    return <p className="text-gray-500 text-sm">No deposit quantity data available.</p>;
  }

  return (
    <div className="w-full h-[400px]">
      {/* 🔘 Chart Limit Toggle Buttons */}
      {/* <div className="flex gap-2 mb-4">
        <button onClick={() => setChartLimit(5)} className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300">Top 5</button>
        <button onClick={() => setChartLimit(10)} className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300">Top 10</button>
        <button onClick={() => setChartLimit(100)} className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300">Show All</button>
      </div> */}

      {/* 📊 Bar Chart */}
      <ResponsiveContainer width="100%" height="100%">
         <BarChart
    data={data}
    // barCategoryGap={100}
    margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
  >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" angle={-45} textAnchor="end" interval={0} />
          <YAxis />
          <Tooltip />
          <Legend
      verticalAlign="top"
      align="center"
      height={36}
    />
          <Bar  dataKey="totalQty" fill="#16a34a" name="Total Deposited Qty" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
