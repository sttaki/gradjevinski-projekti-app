export interface Project {
  id: string;
  name: string;
  description: string;
  investor: string;
  type: ProjectType;
  status: ProjectStatus;
  startDate: string;
  endDate: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  images: string[];
  budget?: number;
  progress: number;
  createdAt: string;
  updatedAt: string;
}

export interface Issue {
  id: string;
  title: string;
  description: string;
  type: IssueType;
  status: IssueStatus;
  priority: Priority;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  images: string[];
  reports: IssueReport[];
  assignedTo?: string;
  createdAt: string;
  updatedAt: string;
  verified: boolean;
}

export interface IssueReport {
  id: string;
  issueId: string;
  reporterName: string;
  reporterEmail: string;
  description: string;
  images: string[];
  verified: boolean;
  createdAt: string;
}

export type ProjectType = 
  | 'residential' 
  | 'commercial' 
  | 'infrastructure' 
  | 'public' 
  | 'industrial';

export type ProjectStatus = 
  | 'planned' 
  | 'in-progress' 
  | 'completed' 
  | 'on-hold' 
  | 'cancelled';

export type IssueType = 
  | 'waste' 
  | 'road-damage' 
  | 'infrastructure' 
  | 'safety' 
  | 'environment' 
  | 'other';

export type IssueStatus = 
  | 'reported' 
  | 'verified' 
  | 'in-progress' 
  | 'resolved' 
  | 'closed';

export type Priority = 'low' | 'medium' | 'high' | 'urgent';

export interface MapMarker {
  id: string;
  type: 'project' | 'issue';
  position: [number, number];
  data: Project | Issue;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'citizen' | 'admin' | 'inspector';
  avatar?: string;
  createdAt: string;
}
