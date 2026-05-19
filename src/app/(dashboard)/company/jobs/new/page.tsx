'use client';
import React, { useState } from 'react';

export default function PostJobPage() {
  const [jobData, setJobData] = useState({ title: '', category: '', salary: '', location: '', description: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Connects to NestJS POST /jobs
    console.log('Publishing vacancy payload:', jobData);
    alert('Opportunity posting successful.');
  };

  return (
    <div className="max-w-3xl mx-auto bg-white border border-slate-200 rounded-xl shadow-sm p-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-900">Post a Corporate Opportunity</h2>
        <p className="text-sm text-slate-500">Publish a new position to attract Bangladeshi CSE talent pools.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Job Title</label>
            <input type="text" placeholder="e.g., Software Engineer" className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-emerald-500" required
              onChange={e => setJobData({...jobData, title: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Category Group</label>
            <input type="text" placeholder="e.g., Infrastructure" className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-emerald-500" required
              onChange={e => setJobData({...jobData, category: e.target.value})} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Salary Bracket</label>
            <input type="text" placeholder="e.g., 35,000 BDT" className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-emerald-500" required
              onChange={e => setJobData({...jobData, salary: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Location Details</label>
            <input type="text" placeholder="e.g., Gulshan, Dhaka" className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-emerald-500" required
              onChange={e => setJobData({...jobData, location: e.target.value})} />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Detailed Description</label>
          <textarea rows={4} placeholder="Provide roles, tech requirements, and target qualifications..." className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-emerald-500" required
            onChange={e => setJobData({...jobData, description: e.target.value})}></textarea>
        </div>

        <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2 px-6 rounded-lg text-sm transition shadow-sm">
          Publish Listing
        </button>
      </form>
    </div>
  );
}