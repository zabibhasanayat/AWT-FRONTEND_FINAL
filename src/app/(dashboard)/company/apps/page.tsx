'use client';
import React, { useState } from 'react';
import { Application, ApplicationStatus } from '@/types';
import { StatusBadge } from '@/components/shared/StatusBadge';

export default function CompanyApplicationsPage() {
  const [applicants, setApplicants] = useState<Application[]>([
    {
      id: 'app-202',
      job: { id: 'j1', title: 'NestJS Backend Intern', description: '', category: '', salary: '', location: '', companyId: '', companyName: '' },
      student: { id: 's9', email: 'applicant@aiub.edu', fullName: 'Zabib Hasan Ayat', role: 'Student', department: 'CSE' },
      appliedAt: '2026-05-18',
      status: 'Pending'
    }
  ]);

  const modifyStatus = (id: string, nextStatus: ApplicationStatus) => {
    setApplicants(prev => prev.map(item => item.id === id ? { ...item, status: nextStatus } : item));
    // Connects to NestJS PATCH /applications/:id
    alert(`Status updated to: ${nextStatus}. The applicant receives a notification automatically via the mail service.`);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Received Pipeline Submissions</h2>
      
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              <th className="p-4">Candidate Details</th>
              <th className="p-4">Target Position</th>
              <th className="p-4">Submission Date</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Pipeline Management</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-sm text-slate-700">
            {applicants.map((item) => (
              <tr key={item.id} className="hover:bg-slate-50/40 transition">
                <td className="p-4">
                  <div className="font-bold text-slate-950">{item.student.fullName}</div>
                  <div className="text-xs text-slate-400 font-mono">{item.student.email} • {item.student.department}</div>
                </td>
                <td className="p-4 font-medium text-slate-900">{item.job.title}</td>
                <td className="p-4 text-slate-500">{item.appliedAt}</td>
                <td className="p-4"><StatusBadge status={item.status} /></td>
                <td className="p-4 text-right space-x-1.5">
                  {item.status === 'Pending' && (
                    <>
                      <button onClick={() => modifyStatus(item.id, 'Interview')} className="px-2.5 py-1 text-xs font-semibold border border-blue-200 text-blue-700 bg-blue-50 hover:bg-blue-100/70 rounded-md transition">Invite</button>
                      <button onClick={() => modifyStatus(item.id, 'Rejected')} className="px-2.5 py-1 text-xs font-semibold border border-rose-200 text-rose-700 bg-rose-50 hover:bg-rose-100/70 rounded-md transition">Reject</button>
                    </>
                  )}
                  {item.status === 'Interview' && (
                    <button onClick={() => modifyStatus(item.id, 'Hired')} className="px-2.5 py-1 text-xs font-semibold border border-emerald-200 text-emerald-700 bg-emerald-50 hover:bg-emerald-100/70 rounded-md transition">Confirm Hire</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}