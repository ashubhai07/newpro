// RESPONSIVE

"use client";
import { useState, useEffect } from 'react';
import LowStockAlert from '@/Components/LowStockAlert';
import EngineerUsageChart from '@/Components/EngineerUsageChart';
import TopRequiredByQtyChart from '@/Components/TopRequiredByQtyChart';



export default function RequiredComponentsPage() {
  const [activeChart, setActiveChart] = useState('engineer'); // or default
  const [showChart, setShowChart] = useState(false);
  const [components, setComponents] = useState([]);
  const [requiredRecords, setRequiredRecords] = useState([]);
  const [componentNames, setComponentNames] = useState([]);
  const [form, setForm] = useState({ name: '', qty: '', Engn: '' });
  const [engineerName, setEngineerName] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [columnFilters, setColumnFilters] = useState({ name: '', Engn: '', requiredQty: '', updatedLqty: '' });

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 100; // You can change this to any number

  // Pagination
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, columnFilters]);

  useEffect(() => {
    const storedComps = JSON.parse(localStorage.getItem('components')) || [];
    setComponents(storedComps);
    setComponentNames(storedComps.map(c => c.name));

    const storedRequired = JSON.parse(localStorage.getItem('requiredRecords')) || [];
    setRequiredRecords(storedRequired);

    const eng = localStorage.getItem('engineerName') || '';
    setEngineerName(eng);
    setForm({ name: '', qty: '', Engn: eng });
  }, []);

  const saveAll = (comps, records) => {
    localStorage.setItem('components', JSON.stringify(comps));
    localStorage.setItem('requiredRecords', JSON.stringify(records));
  };

  const logToMaster = (entry) => {
    const logs = JSON.parse(localStorage.getItem('masterRecords')) || [];
    const now = new Date();
    const date = `${now.getDate()}/${now.getMonth() + 1}/${now.getFullYear()}`;
    const time = `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
    const dateTime = `${date} ${time}`;
    const updatedLogs = [...logs, { ...entry, dateTime }];
    localStorage.setItem('masterRecords', JSON.stringify(updatedLogs));
  };

  // const handleSubmit = (e) => {
  //   e.preventDefault();

  //   const updatedComps = components.map(c => {
  //     if (c.name === form.name) {
  //       return { ...c, Lqty: parseInt(c.Lqty, 10) - parseInt(form.qty, 10) };
  //     }
  //     return c;
  //   });
  //   setComponents(updatedComps);

  //   const matchedComponent = updatedComps.find(c => c.name === form.name);
  //   const now = new Date();
  //   const dateTime = `${now.getDate()}/${now.getMonth() + 1}/${now.getFullYear()}, ${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;

  //   const newRecord = {
  //     serialNumber: matchedComponent.serialNumber,
  //     name: form.name,
  //     requiredQty: form.qty,
  //     updatedLqty: matchedComponent.Lqty,
  //     Engn: form.Engn,
  //     dateTime,
  //   };

  //   const updatedRecords = [...requiredRecords, newRecord];
  //   setRequiredRecords(updatedRecords);
  //   saveAll(updatedComps, updatedRecords);

  //   logToMaster({
  //     type: 'Required',
  //     name: form.name,
  //     qty: form.qty,
  //     gmds: matchedComponent.gmds,
  //     Lqty: matchedComponent.Lqty,
  //     Aqty: matchedComponent.Aqty,
  //     location: matchedComponent.location,
  //     Engn: form.Engn,
  //   });

  //   setForm({ name: '', qty: '', Engn: engineerName });
  // };


const handleSubmit = (e) => {
  e.preventDefault();

  const requiredQty = parseInt(form.qty, 10);
  const selectedComponent = components.find(c => c.name === form.name);

  if (!selectedComponent) return;

  const liveQty = parseInt(selectedComponent.Lqty, 10);

  if (requiredQty > liveQty) {
    alert(`❌ Not enough stock. Available: ${liveQty}, Requested: ${requiredQty}`);
    return;
  }

  // --- Rest of your original code ---
  const updatedComps = components.map(c => {
    if (c.name === form.name) {
      return { ...c, Lqty: liveQty - requiredQty };
    }
    return c;
  });
  setComponents(updatedComps);

  const matchedComponent = updatedComps.find(c => c.name === form.name);
  const now = new Date();
  const dateTime = `${now.getDate()}/${now.getMonth() + 1}/${now.getFullYear()}, ${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;

  const newRecord = {
    serialNumber: matchedComponent.serialNumber,
    name: form.name,
    requiredQty: form.qty,
    updatedLqty: matchedComponent.Lqty,
    Engn: form.Engn,
    dateTime,
  };

  const updatedRecords = [...requiredRecords, newRecord];
  setRequiredRecords(updatedRecords);
  saveAll(updatedComps, updatedRecords);

  logToMaster({
    type: 'Required',
    name: form.name,
    qty: form.qty,
    gmds: matchedComponent.gmds,
    Lqty: matchedComponent.Lqty,
    Aqty: matchedComponent.Aqty,
    location: matchedComponent.location,
    Engn: form.Engn,
  });

  setForm({ name: '', qty: '', Engn: engineerName });
};





  const uniqueValues = {
    name: [...new Set(requiredRecords.map(r => r.name))],
    Engn: [...new Set(requiredRecords.map(r => r.Engn))],
    requiredQty: [...new Set(requiredRecords.map(r => r.requiredQty))],
    updatedLqty: [...new Set(requiredRecords.map(r => r.updatedLqty))]
  };

  const filteredRecords = requiredRecords.filter(record =>
    (columnFilters.name === '' || record.name === columnFilters.name) &&
    (columnFilters.Engn === '' || record.Engn === columnFilters.Engn) &&
    (columnFilters.requiredQty === '' || String(record.requiredQty) === columnFilters.requiredQty) &&
    (columnFilters.updatedLqty === '' || String(record.updatedLqty) === columnFilters.updatedLqty) &&
    (
      record.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.Engn.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.dateTime.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  // pagination
  const totalPages = Math.ceil(filteredRecords.length / itemsPerPage);
  const paginatedRecords = filteredRecords.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  return (
    <>
      <div className='pt-14'><LowStockAlert /></div>
     <div className="p-4 md:p-8 max-w-screen-xl mx-auto">
  {/* === Responsive layout for Form + Chart === */}
  <div className="flex flex-col lg:flex-row gap-6 mb-10">
    
    {/* === Required Form === */}
    <div className="w-full lg:w-1/2">
      <h1 className="text-2xl font-bold mb-4">Required Components</h1>
      <p className="text-sm text-gray-600 mb-4">
        Logged in as: <strong>{engineerName}</strong>
      </p>

      <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
        <select
          className="w-full border p-2"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
          required
        >
          <option value="">-- Select Component --</option>
          {componentNames.map((n, i) => (
            <option key={i} value={n}>{n}</option>
          ))}
        </select>

        <input
          type="number"
          min="1"
          placeholder="Required Quantity"
          className="w-full border p-2"
          value={form.qty}
          onChange={e => setForm({ ...form, qty: e.target.value })}
          required
        />

        <input
          type="text"
          className="w-full border p-2 bg-gray-100 text-gray-600"
          value={form.Engn}
          readOnly
        />

        <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded">
          Require
        </button>
      </form>

      {/* 📱 Toggle Button for Chart on Mobile */}
      <div className="lg:hidden mt-4">
        <button
          onClick={() => setShowChart(prev => !prev)}
          className="bg-purple-600 text-white px-4 py-2 rounded"
        >
          {showChart ? 'Hide Chart' : 'Show Usage Chart'}
        </button>
      </div>
    </div>

    {/* === Chart Section === */}
   {/* === Chart Section === */}
<div className={`w-full lg:w-1/2 ${showChart ? 'block' : 'hidden'} lg:block`}>
  <div className="bg-white shadow-md rounded-lg p-4">
    <h2 className="text-lg font-semibold mb-2">📊 Required Component Analytics</h2>

    {/* Toggle buttons for chart switching */}
    <div className="flex flex-wrap gap-2 mb-4">
      <button
        onClick={() => setActiveChart('engineer')}
        className={`px-3 py-1 rounded text-sm font-medium ${activeChart === 'engineer' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
      >
        Engineer Usage
      </button>
      <button
        onClick={() => setActiveChart('qty')}
        className={`px-3 py-1 rounded text-sm font-medium ${activeChart === 'qty' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
      >
        Top Required Components by Qty
      </button>
    </div>

    {/* Conditionally render selected chart */}
    {activeChart === 'engineer' && <EngineerUsageChart />}
    {activeChart === 'qty' && <TopRequiredByQtyChart />}
  </div>
</div>


  </div>

        <div className="mt-10">
          <input type="text" placeholder="Search by component, engineer or date..." className="w-full border p-2 mb-4" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
        </div>

        <div className="mt-4 overflow-x-auto">
          <h2 className="text-xl font-semibold mb-2">Recent Required Components</h2>
          <table className="min-w-full border whitespace-nowrap text-center">
            <thead>
              <tr className="bg-orange-500 text-center">
                <th className="p-2">S.No.</th>
                <th className="relative p-2 text-center transition-all duration-150 hover:scale-100 hover:bg-white rounded">Component{columnFilters.name && <span className="text-blue-500 text-xs"> ⚗️</span>}
                  <select value={columnFilters.name} onChange={e => setColumnFilters({ ...columnFilters, name: e.target.value })} className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer">
                    <option value="">Component</option>
                    {uniqueValues.name.map((val, i) => (<option key={i} value={val}>{val}</option>))}
                  </select>
                </th>
                <th className="relative p-2 text-center transition-all duration-150 hover:scale-100 hover:bg-white rounded">Required Qty{columnFilters.requiredQty && <span className="text-blue-500 text-xs"> ⚗️</span>}
                  <select value={columnFilters.requiredQty} onChange={e => setColumnFilters({ ...columnFilters, requiredQty: e.target.value })} className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer">
                    <option value="">Required Qty</option>
                    {uniqueValues.requiredQty.map((val, i) => (<option key={i} value={val}>{val}</option>))}
                  </select>
                </th>
                <th className="relative p-2 text-center transition-all duration-150 hover:scale-100 hover:bg-white rounded">Updated Live Qty{columnFilters.updatedLqty && <span className="text-blue-500 text-xs"> ⚗️</span>}
                  <select value={columnFilters.updatedLqty} onChange={e => setColumnFilters({ ...columnFilters, updatedLqty: e.target.value })} className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer">
                    <option value="">Updated Live Qty</option>
                    {uniqueValues.updatedLqty.map((val, i) => (<option key={i} value={val}>{val}</option>))}
                  </select>
                </th>
                <th className="relative p-2 text-center transition-all duration-150 hover:scale-100 hover:bg-white rounded">Engineer{columnFilters.Engn && <span className="text-blue-500 text-xs"> ⚗️</span>}
                  <select value={columnFilters.Engn} onChange={e => setColumnFilters({ ...columnFilters, Engn: e.target.value })} className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer">
                    <option value="">Engineer</option>
                    {uniqueValues.Engn.map((val, i) => (<option key={i} value={val}>{val}</option>))}
                  </select>
                </th>
                <th className="p-2">Date & Time</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecords.length > 0 ? (
                paginatedRecords.map((r, i) => (
                  <tr key={i} className="border-t">
                    <td className="p-2">{(currentPage - 1) * itemsPerPage + i + 1}</td>
                    <td className="p-2">{r.name}</td>
                    <td className="p-2">{r.requiredQty}</td>
                    <td className="p-2">{r.updatedLqty}</td>
                    <td className="p-2">{r.Engn}</td>
                    <td className="p-2 text-sm text-gray-600">{r.dateTime}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="p-2 text-center text-gray-500" colSpan="6">No matching records found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex justify-center items-center mt-10 space-x-2 m ">
          <button
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="px-3 py-1 bg-blue-500 text-white rounded disabled:opacity-50"
          >
            Prev
          </button>

          <span className="text-gray-700">
            Page {currentPage} of {totalPages}
          </span>

          <button
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="px-3 py-1 bg-blue-500 text-white rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </>
  );
}
