
import { Department, NewsItem, LibraryResource, Notice, InstructorProject, ExtensionService } from './types';

export interface GalleryImage {
  id: string;
  url: string;
  title: string;
  category: 'Workshop' | 'Campus' | 'Graduation' | 'Student Life';
}

export const DEPARTMENTS: Department[] = [
  {
    id: 'ict',
    name: 'Information Communication Technology',
    description: 'Master the digital world through software development, networking, and hardware maintenance.',
    icon: 'fa-laptop-code',
    courses: ['Web Development', 'Network Administration', 'Database Management', 'Hardware Maintenance']
  },
  {
    id: 'auto',
    name: 'Automotive Technology',
    description: 'Expert training in vehicle maintenance, engine diagnostics, and modern automotive engineering.',
    icon: 'fa-car',
    courses: ['Engine Overhauling', 'Auto-Electricity', 'Chassis Maintenance', 'Diesel Engine Service']
  },
  {
    id: 'construction',
    name: 'Construction Technology',
    description: 'Build the future with skills in masonry, carpentry, and architectural drafting.',
    icon: 'fa-trowel-bricks',
    courses: ['Masonry', 'Carpentry', 'Plumbing', 'Drafting']
  },
  {
    id: 'electrical',
    name: 'Electrical & Electronics',
    description: 'Harness the power of electricity through industrial installation and electronics repair.',
    icon: 'fa-bolt',
    courses: ['Industrial Installation', 'Electronics Service', 'Power Transmission', 'Solar Installation']
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing & Mechanical',
    description: 'Precision engineering and manufacturing processes using modern tools and machinery.',
    icon: 'fa-gears',
    courses: ['Machining', 'Welding', 'Metal Fabrication', 'Industrial Maintenance']
  },
  {
    id: 'garment',
    name: 'Garment & Textiles',
    description: 'Fashion and industrial textile production techniques for the modern garment industry.',
    icon: 'fa-shirt',
    courses: ['Pattern Making', 'Tailoring', 'Industrial Sewing', 'Fashion Design']
  }
];

export const INSTRUCTOR_PROJECTS: InstructorProject[] = [
  {
    id: 'p1',
    title: 'Solar-Powered Irrigation Controller',
    instructor: 'Abebe Kebede',
    department: 'Electrical Engineering',
    description: 'An automated water management system designed for local small-scale farmers to optimize water usage.',
    image: 'https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&q=80&w=800',
    impact: 'Increased crop yield by 25% in pilot farms.'
  },
  {
    id: 'p2',
    title: 'IoT-Based Smart Energy Meter',
    instructor: 'Selamawit Tadesse',
    department: 'ICT',
    description: 'A real-time energy monitoring device that allows campus facilities to track electricity consumption via a mobile app.',
    image: 'https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?auto=format&fit=crop&q=80&w=800',
    impact: 'Reduced campus energy waste by 15%.'
  },
  {
    id: 'p3',
    title: 'Ergonomic Bamboo Furniture Suite',
    instructor: 'Daniel Haile',
    department: 'Construction & Woodwork',
    description: 'A collection of low-cost, high-durability office furniture using treated local bamboo materials.',
    image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=800',
    impact: 'Proposed for all new government primary schools in the region.'
  }
];

export const EXTENSION_SERVICES: ExtensionService[] = [
  {
    id: 's1',
    title: 'SME Capacity Building',
    description: 'Specialized training for local Small and Medium Enterprises in production management and safety.',
    icon: 'fa-users-gear',
    benefit: 'Over 50 local workshops certified in last 2 years.'
  },
  {
    id: 's2',
    title: 'Industrial Machine Repair',
    description: 'On-site technical consultancy and maintenance for local textile and manufacturing industries.',
    icon: 'fa-screwdriver-wrench',
    benefit: 'Minimized industrial downtime for 12 local factories.'
  },
  {
    id: 's3',
    title: 'Kaizen Implementation',
    description: 'Guided productivity improvement and waste reduction programs for industrial partners.',
    icon: 'fa-chart-line',
    benefit: 'Average 30% efficiency increase in partner industries.'
  }
];

export const NEWS: NewsItem[] = [
  {
    id: '1',
    title: 'New Solar Lab Inaugurated',
    date: 'Oct 15, 2023',
    summary: 'Our college has officially opened a state-of-the-art solar energy lab supported by international partners.',
    image: 'https://images.unsplash.com/photo-1509391366360-fe5bb658589b?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    title: 'Annual Graduation Ceremony',
    date: 'Nov 20, 2023',
    summary: 'Celebrating over 500 graduates joining the skilled workforce across various industrial sectors.',
    image: 'https://images.unsplash.com/photo-1523050335456-c4664795325c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '3',
    title: 'Industry Partnership with Ethio-Telecom',
    date: 'Dec 05, 2023',
    summary: 'New internship opportunities for ICT students in collaboration with the nations leading telecom provider.',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800'
  }
];

export const GALLERY_IMAGES: GalleryImage[] = [
  { id: '1', url: 'https://images.unsplash.com/photo-1581092334651-ddf26d9a1930?auto=format&fit=crop&q=80&w=800', title: 'Automotive Workshop', category: 'Workshop' },
  { id: '2', url: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800', title: 'ICT Computer Lab', category: 'Workshop' },
  { id: '3', url: 'https://images.unsplash.com/photo-1541339907198-e08756ebafe3?auto=format&fit=crop&q=80&w=800', title: 'Main Campus Entrance', category: 'Campus' },
  { id: '4', url: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&q=80&w=800', title: 'Graduation Day 2023', category: 'Graduation' },
  { id: '5', url: 'https://images.unsplash.com/photo-1503387762-592dea58ef23?auto=format&fit=crop&q=80&w=800', title: 'Construction Site Training', category: 'Workshop' },
  { id: '6', url: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=800', title: 'Group Discussion', category: 'Student Life' },
  { id: '7', url: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800', title: 'Electronics Lab', category: 'Workshop' },
  { id: '8', url: 'https://images.unsplash.com/photo-1574092168846-953bc9980648?auto=format&fit=crop&q=80&w=800', title: 'Student Sports Event', category: 'Student Life' },
  { id: '9', url: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=800', title: 'Library Study Area', category: 'Campus' },
];

export const LIBRARY_RESOURCES: LibraryResource[] = [
  { id: '1', title: 'Modern Automotive Technology', author: 'James E. Duffy', category: 'Automotive', image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=400', isDigital: false },
  { id: '2', title: 'Introduction to Algorithms', author: 'Cormen et al.', category: 'ICT', image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&q=80&w=400', isDigital: true },
  { id: '3', title: 'Electrical Engineering Principles', author: 'Allan R. Hambley', category: 'Engineering', image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=400', isDigital: false },
  { id: '4', title: 'Civil Engineering Handbook', author: 'W.F. Chen', category: 'Engineering', image: 'https://images.unsplash.com/photo-1503387762-592dea58ef23?auto=format&fit=crop&q=80&w=400', isDigital: true },
  { id: '5', title: 'Network Essential Training', author: 'Cisco Systems', category: 'ICT', image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=400', isDigital: true },
  { id: '6', title: 'Technical Mathematics', author: 'Paul Calter', category: 'General', image: 'https://images.unsplash.com/photo-1509228468518-180dd482180c?auto=format&fit=crop&q=80&w=400', isDigital: false },
];

export const NOTICES: Notice[] = [
  {
    id: '1',
    title: 'Semester Registration Deadline',
    date: 'Sept 10, 2023',
    content: 'All returning students must complete their registration for the Fall semester by September 15th. Late registration fees will apply after this date.',
    type: 'Urgent'
  },
  {
    id: '2',
    title: 'Workshop Safety Training Schedule',
    date: 'Sept 05, 2023',
    content: 'Mandatory safety training for all Automotive and Manufacturing students will take place in the Main Hall on Sept 12th at 9:00 AM.',
    type: 'Academic'
  },
  {
    id: '3',
    title: 'Annual Sports Day 2023',
    date: 'Aug 28, 2023',
    content: 'Get ready for the Almaz Boehm Sports Day! Registration for track and field events is now open at the Student Affairs office.',
    type: 'Event'
  },
  {
    id: '4',
    title: 'Holiday Closing Notice',
    date: 'Aug 25, 2023',
    content: 'The college will remain closed for the national holiday on September 11th. Classes will resume on September 12th.',
    type: 'General'
  }
];
