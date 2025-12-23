
import React from 'react';
import { DEPARTMENTS } from '../constants';

const Departments: React.FC = () => {
  return (
    <div className="py-16 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Academic Departments</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover our diverse range of technical and vocational programs designed to equip you with industry-standard skills.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12">
          {DEPARTMENTS.map((dept, index) => (
            <div 
              key={dept.id} 
              className={`flex flex-col md:flex-row items-center bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 ${
                index % 2 !== 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              <div className="w-full md:w-1/3 bg-blue-900 p-12 text-white flex flex-col items-center justify-center text-center">
                <div className="w-20 h-20 bg-blue-800 rounded-2xl flex items-center justify-center mb-6">
                  <i className={`fa-solid ${dept.icon} text-4xl text-yellow-400`}></i>
                </div>
                <h2 className="text-2xl font-bold mb-4">{dept.name}</h2>
              </div>
              <div className="w-full md:w-2/3 p-8 md:p-12">
                <h3 className="text-xl font-semibold mb-4 text-blue-900">Program Overview</h3>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  {dept.description} Our curriculum is strictly aligned with national TVET standards, emphasizing 70% practical workshop time and 30% theoretical classroom learning.
                </p>
                
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <i className="fa-solid fa-list-check mr-2 text-yellow-500"></i>
                  Available Courses
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {dept.courses.map((course, idx) => (
                    <div key={idx} className="flex items-center text-sm text-gray-700 bg-gray-50 p-3 rounded-lg border border-gray-100">
                      <i className="fa-solid fa-circle-check text-green-500 mr-3"></i>
                      {course}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Departments;
