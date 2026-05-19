'use client';
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { UserRole } from '@/types';

export function Sidebar({ role }: { role: UserRole }) {
  const pathname = usePathname();
  
  const isActive = (path: string) => pathname === path ? 'bg-slate-800 text-emerald-400' : 'text-slate-300 hover:bg-slate-800/60';

  return (
    <aside className="w-64 h-screen bg-slate-950 text-slate-100 flex flex-col fixed left-0 top-0 border-r border-slate-800/60 z-20">
      <div className="p-6 border-b border-slate-800/60">
        <h1 className="text-lg font-bold tracking-tight text-emerald-400">BD-CS Jobs Portal</h1>
        <p className="text-slate-500 text-[10px] uppercase tracking-widest mt-0.5">Backend Core Integration</p>
      </div>
      
      <nav className="flex-1 p-4 space-y-1.5">
        {role === 'Student' && (
          <>
            <div className="text-[10px] font-semibold text-slate-500 px-3 uppercase tracking-wider mb-2">Student Actions</div>
            <Link href="/student/jobs" className={`block px-3 py-2 rounded-lg text-sm transition font-medium ${isActive('/student/jobs')}`}>Browse Jobs</Link>
            <Link href="/student/apps" className={`block px-3 py-2 rounded-lg text-sm transition font-medium ${isActive('/student/apps')}`}>My Applications</Link>
          </>
        )}
        {role === 'Company' && (
          <>
            <div className="text-[10px] font-semibold text-slate-500 px-3 uppercase tracking-wider mb-2">HR Operations</div>
            <Link href="/company/jobs/new" className={`block px-3 py-2 rounded-lg text-sm transition font-medium ${isActive('/company/jobs/new')}`}>Post a Job</Link>
            <Link href="/company/apps" className={`block px-3 py-2 rounded-lg text-sm transition font-medium ${isActive('/company/apps')}`}>Review Applicants</Link>
          </>
        )}
      </nav>
    </aside>
  );
}