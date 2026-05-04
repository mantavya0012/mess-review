import { useState } from 'react';
import axios from 'axios';
import { jsPDF } from 'jspdf';
import toast from 'react-hot-toast';
import StarRating from '../components/StarRating';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const initial = {
  fullName: '', rollNumber: '', branch: '', year: '', messType: '',
  review: '', rating: 0, hygieneRating: 0, foodQualityRating: 0,
};

export default function ReviewFormPage() {
  const [form, setForm] = useState(initial);
  const [loading, setLoading] = useState(false);
  const date = new Date().toISOString().slice(0, 10);

  const submit = async (e) => {
    e.preventDefault();
    if (Object.values({ ...form, rating: form.rating, hygieneRating: form.hygieneRating, foodQualityRating: form.foodQualityRating }).some((v) => v === '' || v === 0)) {
      return toast.error('Please fill all required fields.');
    }
    setLoading(true);
    try {
      const payload = { ...form, date };
      await axios.post(`${API}/submit-review`, payload);
      const doc = new jsPDF();
      doc.setFontSize(18);
      doc.text('UPTTI Mess Review', 20, 20);
      doc.setFontSize(12);
      Object.entries(payload).forEach(([k, v], i) => doc.text(`${k}: ${typeof v === 'number' ? '★'.repeat(v) : v}`, 20, 35 + i * 10));
      doc.save(`mess-review-${payload.rollNumber}.pdf`);
      toast.success('Review submitted successfully!');
      setForm(initial);
    } catch {
      toast.error('Submission failed. Check backend connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="max-w-3xl mx-auto glass rounded-3xl p-6 md:p-8 animate-fadeIn space-y-4">
      <div className="w-20 h-20 mx-auto bg-blue-200 rounded-full flex items-center justify-center text-blue-700 font-bold">LOGO</div>
      <h2 className="text-2xl font-bold text-center">Mess Feedback Form</h2>
      <div className="grid md:grid-cols-2 gap-4">
        <input className="p-3 rounded-xl" placeholder="Full Name" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
        <input className="p-3 rounded-xl" placeholder="Roll Number" value={form.rollNumber} onChange={(e) => setForm({ ...form, rollNumber: e.target.value })} />
        <select className="p-3 rounded-xl" value={form.branch} onChange={(e) => setForm({ ...form, branch: e.target.value })}><option value="">Branch</option><option>CSE</option><option>IT</option><option>Mechanical</option><option>Textile</option><option>ECE</option></select>
        <select className="p-3 rounded-xl" value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })}><option value="">Year</option><option>1st</option><option>2nd</option><option>3rd</option><option>4th</option></select>
        <input className="p-3 rounded-xl" value={date} readOnly />
        <select className="p-3 rounded-xl" value={form.messType} onChange={(e) => setForm({ ...form, messType: e.target.value })}><option value="">Mess Type</option><option>Breakfast</option><option>Lunch</option><option>Dinner</option></select>
      </div>
      <StarRating label="Overall Rating" value={form.rating} onChange={(rating) => setForm({ ...form, rating })} />
      <StarRating label="Hygiene Rating" value={form.hygieneRating} onChange={(hygieneRating) => setForm({ ...form, hygieneRating })} />
      <StarRating label="Food Quality Rating" value={form.foodQualityRating} onChange={(foodQualityRating) => setForm({ ...form, foodQualityRating })} />
      <textarea className="p-3 rounded-xl w-full" rows="4" placeholder="Review / Reason" value={form.review} onChange={(e) => setForm({ ...form, review: e.target.value })} />
      <div className="flex gap-3">
        <button disabled={loading} className="bg-blue-600 text-white rounded-xl px-6 py-3 hover:bg-blue-700">{loading ? 'Submitting...' : 'Submit Review'}</button>
        <button type="button" onClick={() => window.print()} className="border border-blue-500 rounded-xl px-6 py-3">Print</button>
      </div>
    </form>
  );
}
