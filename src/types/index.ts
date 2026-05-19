export type UserRole = 'Student' | 'Company' | 'Admin';
export type ApplicationStatus = 'Pending' | 'Interview' | 'Hired' | 'Rejected';

export interface User {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  department?: string;
}

export interface Job {
  id: string;
  title: string;
  description: string;
  category: string;
  salary: string;
  location: string;
  companyId: string;
  companyName: string;
}

export interface Application {
  id: string;
  job: Job;
  student: User;
  appliedAt: string;
  status: ApplicationStatus;
}