
import React from 'react';
import { INSTRUCTOR_PROJECTS } from '../constants';

const TechnologyWork: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-16 animate-fadeIn">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-blue-900 mb-4">Innovation & Technology</h1>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Our instructors aren't just teachers; they are innovators. Explore the technological solutions developed within our workshops to solve local and national challenges.
          </p>
        </div>

        {/* Featured Project */}
        <div className="bg-blue-900 rounded-3xl overflow-hidden shadow-2xl mb-16 flex flex-col lg:flex-row transform transition-all duration-500 hover:shadow-blue-900/20">
          <div className="lg:w-1/2">
            <img 
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1200" 
              alt="Lab Innovation" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:w-1/2 p-8 md:p-12 text-white flex flex-col justify-center">
            <span className="bg-yellow-500 text-blue-950 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-4 inline-block w-max">Featured Project</span>
            <h2 className="text-3xl font-bold mb-6">Smart Factory Automation Prototype</h2>
            <p className="text-blue-100 mb-8 leading-relaxed">
              Developed by our Manufacturing and ICT departments, this prototype demonstrates real-time assembly line monitoring using local hardware components and open-source software.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="border-l-2 border-yellow-500 pl-4">
                <p className="text-2xl font-bold">70%</p>
                <p className="text-[10px] uppercase text-blue-300">Cost Savings</p>
              </div>
              <div className="border-l-2 border-yellow-500 pl-4">
                <p className="text-2xl font-bold">100%</p>
                <p className="text-[10px] uppercase text-blue-300">Local Materials</p>
              </div>
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {INSTRUCTOR_PROJECTS.map((project) => (
            <div 
              key={project.id} 
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 group hover:shadow-2xl hover:shadow-blue-900/10 hover:-translate-y-2 hover:scale-[1.01] hover:border-blue-100 transition-all duration-300 ease-out"
            >
              <div className="h-52 overflow-hidden relative">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out" 
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-lg text-[10px] font-bold text-blue-900 shadow-sm border border-white/50">
                  {project.department}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors duration-300">{project.title}</h3>
                <p className="text-xs text-blue-600 font-medium mb-4 flex items-center">
                  <i className="fa-solid fa-user-tie mr-2"></i> {project.instructor}
                </p>
                <p className="text-gray-600 text-sm mb-6 line-clamp-3 leading-relaxed">
                  {project.description}
                </p>
                <div className="pt-4 border-t border-gray-50 bg-gray-50/50 -mx-6 px-6 py-4 transition-colors duration-300 group-hover:bg-blue-50/30">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Impact Result</p>
                  <p className="text-xs font-bold text-gray-700 italic">"{project.impact}"</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Collaborate */}
        <div className="mt-20 p-12 bg-white rounded-3xl text-center border border-dashed border-blue-200">
          <i className="fa-solid fa-flask-vial text-5xl text-blue-100 mb-6"></i>
          <h2 className="text-2xl font-bold text-blue-900 mb-4">Partner With Our Innovation Lab</h2>
          <p className="text-gray-600 max-w-xl mx-auto mb-8">
            Are you an industry leader with a technical challenge? Our instructors and senior students are ready to collaborate on research and development.
          </p>
          <button className="bg-blue-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-800 hover:shadow-lg transition-all transform hover:scale-105 active:scale-95">
            Propose a Project
          </button>
        </div>
      </div>
    </div>
  );
};

export default TechnologyWork;
