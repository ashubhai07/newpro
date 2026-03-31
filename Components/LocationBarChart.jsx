'use client';
import { useEffect, useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

export default function LocationBarChart() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const storedComponents = JSON.parse(localStorage.getItem('components')) || [];

    const locationCounts = {};

    storedComponents.forEach(comp => {
      const loc = comp.location;
      if (loc) {
        locationCounts[loc] = (locationCounts[loc] || 0) + 1;
      }
    });

    const result = Object.entries(locationCounts).map(([location, count]) => ({
      location,
      count
    }));

    setData(result);
  }, []);

  if (data.length === 0) {
    return <p className="text-gray-500 text-sm">No location data to show.</p>;
  }

  return (
    <div className="w-full h-[400px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 60 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="location" angle={-45} textAnchor="end" interval={0} />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="count" fill="#34d399" name="Component Types" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
