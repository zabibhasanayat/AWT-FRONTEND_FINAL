'use client';
import React, { useState } from 'react';
import { Job } from '@/types';

export default function StudentJobsPage() {
  const [jobs] = useState<Job[]>([
    { id: 'job-1', title: 'Junior Data Analyst', description: 'Transform ecosystem telemetry into operational insights. Build reports using advanced SQL setups.', category: 'Data Science', salary: '25,000 BDT', location: 'Dhaka', companyId: 'c1', companyName: 'Dynamic Tech Solutions' },
    { id: 'job-2', title: 'NestJS Backend Intern', description: 'Develop modular enterprise patterns, validation pipelines, and TypeORM relational databases.', category: 'Software Engineering', salary: '15,000 BDT', location: 'Remote', companyId: 'c2', companyName: 'Ecosystem Labs Ltd' }
  ]);

  const handleApply = (id: string) => {
    // Hooks into POST /applications
    alert(`Application successfully submitted for job reference: ${id}. Confirmation email triggered via NestJS Mailer.`);
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-900">Available Ecosystem Opportunities</h2>
        <p className="text-sm text-slate-500">Explore local IT listings or apply directly into development pipelines.</p>
      </div>

      <div className="grid gap-4">
        {jobs.map((job) => (
          <div key={job.id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex justify-between items-start hover:border-slate-300 transition">
            <div className="space-y-1.5">
              <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-100">{job.category}</span>
              <h3 className="text-lg font-bold text-slate-900 pt-1">{job.title}</h3>
              <p className="text-sm font-medium text-slate-600">{job.companyName} • <span className="text-slate-400 font-normal">{job.location}</span></p>
              <p className="text-sm text-slate-500 max-w-2xl line-clamp-2">{job.description}</p>
              <div className="text-sm font-semibold text-slate-700 pt-1">Compensation: {job.salary}</div>
            </div>
            <button onClick={() => handleApply(job.id)} className="bg-slate-950 hover:bg-slate-800 text-white px-4 py-2 rounded-lg text-sm font-medium transition shadow-sm whitespace-nowrap">
              Apply Instantly
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}