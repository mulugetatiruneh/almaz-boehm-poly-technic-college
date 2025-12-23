
export interface Department {
  id: string;
  name: string;
  description: string;
  icon: string;
  courses: string[];
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  summary: string;
  image: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface LibraryResource {
  id: string;
  title: string;
  author: string;
  category: 'Engineering' | 'ICT' | 'Automotive' | 'General' | 'Digital';
  image: string;
  isDigital: boolean;
}

export interface Notice {
  id: string;
  title: string;
  date: string;
  content: string;
  type: 'Urgent' | 'Academic' | 'General' | 'Event';
}

export interface InstructorProject {
  id: string;
  title: string;
  instructor: string;
  department: string;
  description: string;
  image: string;
  impact: string;
}

export interface ExtensionService {
  id: string;
  title: string;
  description: string;
  icon: string;
  benefit: string;
}
