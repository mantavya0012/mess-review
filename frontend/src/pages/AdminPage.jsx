import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function AdminPage() {
  const [rows, setRows] = useState([]);
  const [filters, setFilters] = useState({ date: '', branch: '', rating: '' });

  useEffect(() => {
    axios.get(`${API}/reviews`).then((r) => setRows(r.data.reviews || []));
  }, []);

  const filtered = useMemo(() => rows.filter((r) =>
    (!filters.date || r.date === filters.date) &&
    (!filters.branch || r.branch === filters.branch) &&
    (!filters.rating || String(r.rating) === filters.rating)
  ), [rows, filters]);

  return (
    <div className="max-w-6xl mx-auto glass rounded-3xl p-6 space-y-4">
      <h2 className="text-2xl font-bold">Admin Dashboard</h2>
      <div className="grid md:grid-cols-4 gap-3">
        <input type="date" className="p-2 rounded-lg" onChange={(e) => setFilters({ ...filters, date: e.target.value })} />
        <input placeholder="Branch" className="p-2 rounded-lg" onChange={(e) => setFilters({ ...filters, branch: e.target.value })} />
        <input placeholder="Rating" className="p-2 rounded-lg" onChange={(e) => setFilters({ ...filters, rating: e.target.value })} />
        <a href={`${API}/download-excel`} className="bg-blue-600 text-white rounded-lg px-4 py-2 text-center">Download Excel</a>
      </div>
      <div className="overflow-auto">
        <table className="w-full text-sm">
          <thead><tr className="text-left border-b"><th>Name</th><th>Roll</th><th>Branch</th><th>Date</th><th>Mess</th><th>Rating</th><th>Review</th></tr></thead>
          <tbody>
            {filtered.map((r, i) => <tr key={i} className="border-b"><td>{r.fullName}</td><td>{r.rollNumber}</td><td>{r.branch}</td><td>{r.date}</td><td>{r.messType}</td><td>{'★'.repeat(Number(r.rating || 0))}</td><td>{r.review}</td></tr>)}
          </tbody>
        </table>
      </div>
    </div>
  );
}
