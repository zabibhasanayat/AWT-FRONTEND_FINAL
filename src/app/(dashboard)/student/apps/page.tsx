'use client';
import React, { useState } from 'react';
import { Application } from '@/types';
import { StatusBadge } from '@/components/shared/StatusBadge';

export default function StudentApplicationsPage() {
  const [apps] = useState<Application[]>([
    {
      id: 'app-101',
      job: { id: 'job-1', title: 'Junior Data Analyst', description: '', category: '', salary: '', location: '', companyId: '', companyName: 'Dynamic Tech Solutions' },
      student: { id: 's1', email: '', fullName: '', role: 'Student' },
      appliedAt: '2026-05-19',
      status: 'Interview'
    }
  ]);

  return (
    <div className="max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold text-slate-900 mb-2">My Applied Positions</h2>
      <p className="text-sm text-slate-500 mb-6">Track and follow your submitted real-time application processing states.</p>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        {apps.length === 0 ? (
          <div className="p-8 text-center text-slate-400 text-sm">No submissions recorded yet.</div>
        ) : (
          <div className="divide-y divide-slate-200">
            {apps.map((app) => (
              <div key={app.id} className="p-5 flex justify-between items-center hover:bg-slate-50/50 transition">
                <div>
                  <h4 className="font-bold text-slate-900">{app.job.title}</h4>
                  <p className="text-xs text-slate-500 mt-0.5">{app.job.companyName} • Applied on {app.appliedAt}</p>
                </div>
                <StatusBadge status={app.status} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}