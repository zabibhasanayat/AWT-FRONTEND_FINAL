'use client';
import React, { useState } from 'react';
import { Sidebar } from '@/components/shared/Sidebar';
import { UserRole } from '@/types';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  // Simple role toggle simulation for local configuration checking
  const [currentRole, setCurrentRole] = useState<UserRole>('Student');

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar role={currentRole} />
      
      <div className="pl-64">
        <header className="h-16 border-b border-slate-200 bg-white flex items-center justify-between px-8 sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 font-medium">Environment Sandbox Mode:</span>
            <select 
              value={currentRole} 
              onChange={(e) => setCurrentRole(e.target.value as UserRole)}
              className="text-xs font-semibold bg-slate-100 border rounded p-1 cursor-pointer outline-none text-slate-700"
            >
              <option value="Student">Student View</option>
              <option value="Company">Company View</option>
            </select>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center text-white text-xs font-bold shadow-sm">
              U
            </div>
          </div>
        </header>
        
        <div className="p-8">
          {children}
        </div>
      </div>
    </div>
  );
}