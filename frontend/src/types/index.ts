export interface Issue {
  id: string;
  title: string;
  description: string;
  category: 'pothole' | 'garbage' | 'streetlight' | 'water' | 'other';
  status: 'reported' | 'assigned' | 'in_progress' | 'resolved';
  location: {
    lat: number;
    lng: number;
  };
  reportedBy: string;
  reportedAt: string;
  imageUrl: string;
  upvotes: number;
  assignedTo?: string;
  resolvedAt?: string;
  beforeImage?: string;
  afterImage?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  type: 'citizen' | 'admin' | 'worker';
  points: number;
  badges: string[];
  reports: number;
}

export interface CreateIssueRequest {
  title: string;
  description: string;
  category: Issue['category'];
  location: {
    lat: number;
    lng: number;
  };
  reportedBy: string;
  imageUrl: string;
}
