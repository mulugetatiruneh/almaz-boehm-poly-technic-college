
import React from 'react';
import { Link } from 'react-router-dom';
import { DEPARTMENTS, NEWS, NOTICES } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="animate-fadeIn">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1541339907198-e08756ebafe3?auto=format&fit=crop&q=80&w=2000" 
            alt="College Campus" 
            className="w-full h-full object-cover brightness-50"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-white">
          <div className="max-w-2xl">
            <span className="bg-yellow-500 text-blue-950 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 inline-block">
              Excellence in TVET
            </span>
            <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
              Empower Your Future with <span className="text-yellow-400">AB Polytechnic</span>
            </h1>
            <p className="text-lg text-blue-100 mb-8 leading-relaxed">
              Gain practical skills at abpolytech.edu.et and join the next generation of industrial leaders in Ethiopia.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/admissions" className="bg-yellow-500 text-blue-950 px-8 py-3 rounded-lg font-bold hover:bg-yellow-400 transition-all shadow-lg transform hover:-translate-y-1">
                Apply Now
              </Link>
              <Link to="/departments" className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-3 rounded-lg font-bold hover:bg-white/20 transition-all">
                Explore Programs
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats & Recent Notices Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-3 grid grid-cols-2 md:grid-cols-4 gap-4 text-center border-r border-gray-100 pr-8">
              <div className="p-4 bg-gray-50 rounded-2xl">
                <div className="text-2xl font-bold text-blue-900">25+</div>
                <div className="text-gray-500 text-[10px] uppercase tracking-wider">Years Exp</div>
              </div>
              <div className="p-4 bg-gray-50 rounded-2xl">
                <div className="text-2xl font-bold text-blue-900">5000+</div>
                <div className="text-gray-500 text-[10px] uppercase tracking-wider">Graduates</div>
              </div>
              <div className="p-4 bg-gray-50 rounded-2xl">
                <div className="text-2xl font-bold text-blue-900">12</div>
                <div className="text-gray-500 text-[10px] uppercase tracking-wider">Programs</div>
              </div>
              <div className="p-4 bg-gray-50 rounded-2xl">
                <div className="text-2xl font-bold text-blue-900">100%</div>
                <div className="text-gray-500 text-[10px] uppercase tracking-wider">Practical</div>
              </div>
            </div>

            {/* Home Page Notice Snippet */}
            <div className="lg:col-span-1">
              <div className="bg-blue-900 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-400/10 rounded-full translate-x-12 -translate-y-12"></div>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-sm uppercase tracking-wider">Latest Notices</h3>
                  <Link to="/notices" className="text-[10px] text-yellow-400 hover:underline">View All</Link>
                </div>
                <div className="space-y-4">
                  {NOTICES.slice(0, 2).map((notice) => (
                    <div key={notice.id} className="border-l-2 border-yellow-400 pl-3">
                      <p className="text-[10px] text-blue-200 mb-1">{notice.date}</p>
                      <h4 className="text-xs font-bold line-clamp-1">{notice.title}</h4>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Purpose Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Core Identity</h2>
            <div className="w-20 h-1 bg-yellow-500 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-white border border-gray-100 text-center hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-6">
                <i className="fa-solid fa-bullseye text-xl"></i>
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">Our Mission</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                To provide high-quality, relevant technical and vocational training that fosters industrial growth and innovation.
              </p>
            </div>
            <div className="p-8 rounded-3xl bg-blue-900 text-white text-center shadow-xl transform scale-105 z-10">
              <div className="w-14 h-14 bg-yellow-500 text-blue-900 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <i className="fa-solid fa-eye text-xl"></i>
              </div>
              <h3 className="text-xl font-bold mb-3">Our Vision</h3>
              <p className="text-blue-100 text-sm leading-relaxed">
                To be the leading polytechnic recognized for producing innovative professionals driving economic transformation.
              </p>
            </div>
            <div className="p-8 rounded-3xl bg-white border border-gray-100 text-center hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-6">
                <i className="fa-solid fa-hand-holding-heart text-xl"></i>
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">Our Values</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Built on Excellence, Integrity, and Innovation, ensuring our students become ethical industry leaders.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Departments Preview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Departments</h2>
            <div className="w-20 h-1 bg-yellow-500 mx-auto mb-6"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {DEPARTMENTS.slice(0, 3).map((dept) => (
              <div key={dept.id} className="bg-gray-50 rounded-2xl shadow-sm border border-gray-100 p-8 hover:shadow-xl transition-all group">
                <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <i className={`fa-solid ${dept.icon} text-2xl`}></i>
                </div>
                <h3 className="text-xl font-bold mb-3">{dept.name}</h3>
                <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                  {dept.description}
                </p>
                <Link to="/departments" className="text-blue-600 font-bold text-sm flex items-center group-hover:translate-x-2 transition-transform">
                  Learn More <i className="fa-solid fa-arrow-right ml-2"></i>
                </Link>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
             <Link to="/departments" className="inline-block border-2 border-blue-900 text-blue-900 px-8 py-3 rounded-lg font-bold hover:bg-blue-900 hover:text-white transition-colors">
                View All Departments
              </Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-blue-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl font-bold mb-6">Ready to Build Your Career?</h2>
          <p className="text-blue-200 mb-10 max-w-2xl mx-auto">
            Our admissions are currently open at abpolytech.edu.et. Secure your spot in one of our award-winning programs today.
          </p>
          <Link to="/admissions" className="bg-yellow-500 text-blue-950 px-10 py-4 rounded-xl font-bold text-lg hover:bg-yellow-400 transition-all shadow-xl">
            Start Your Application
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;