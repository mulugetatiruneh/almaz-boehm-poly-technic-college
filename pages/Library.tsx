
import React, { useState } from 'react';
import { LIBRARY_RESOURCES } from '../constants';

const Library: React.FC = () => {
  const categories = ['All', 'Engineering', 'ICT', 'Automotive', 'General', 'Digital'];
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredResources = LIBRARY_RESOURCES.filter(res => {
    const matchesCategory = activeCategory === 'All' || res.category === activeCategory;
    const matchesSearch = res.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          res.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-gray-50 min-h-screen pb-16 animate-fadeIn">
      {/* Hero Header */}
      <div className="bg-blue-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=2000" alt="Library BG" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Learning Resource Center</h1>
          <p className="text-blue-100 max-w-2xl mx-auto text-lg leading-relaxed">
            Access thousands of physical books, digital journals, and multimedia resources to support your technical education and research.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-10 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            
            {/* Search & Filter */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="relative w-full md:w-96">
                <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
                <input 
                  type="text" 
                  placeholder="Search by title or author..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                      activeCategory === cat 
                      ? 'bg-blue-600 text-white shadow-md' 
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Resources Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredResources.map(res => (
                <div key={res.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 group hover:shadow-xl transition-all">
                  <div className="relative h-64 overflow-hidden">
                    <img src={res.image} alt={res.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute top-4 right-4">
                      {res.isDigital ? (
                        <span className="bg-green-500 text-white px-2 py-1 rounded text-[10px] font-bold uppercase flex items-center">
                          <i className="fa-solid fa-cloud-arrow-down mr-1"></i> Digital
                        </span>
                      ) : (
                        <span className="bg-blue-600 text-white px-2 py-1 rounded text-[10px] font-bold uppercase flex items-center">
                          <i className="fa-solid fa-book mr-1"></i> Physical
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="p-6">
                    <span className="text-blue-600 text-[10px] font-bold uppercase tracking-wider mb-2 block">{res.category}</span>
                    <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">{res.title}</h3>
                    <p className="text-gray-500 text-sm mb-4">By {res.author}</p>
                    <button className="w-full py-2 border-2 border-blue-900 text-blue-900 rounded-lg text-sm font-bold hover:bg-blue-900 hover:text-white transition-colors">
                      {res.isDigital ? 'Access E-Book' : 'Check Availability'}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {filteredResources.length === 0 && (
              <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
                <i className="fa-solid fa-book-open text-5xl text-gray-200 mb-4"></i>
                <p className="text-gray-500">No resources found matching your criteria.</p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold mb-6 flex items-center">
                <i className="fa-solid fa-clock text-yellow-500 mr-3"></i> Opening Hours
              </h3>
              <ul className="space-y-3 text-sm">
                <li className="flex justify-between border-b border-gray-50 pb-2">
                  <span className="text-gray-600">Monday - Friday</span>
                  <span className="font-bold">8:00 - 18:00</span>
                </li>
                <li className="flex justify-between border-b border-gray-50 pb-2">
                  <span className="text-gray-600">Saturday</span>
                  <span className="font-bold">9:00 - 16:00</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-gray-600">Sunday</span>
                  <span className="text-red-500 font-bold uppercase">Closed</span>
                </li>
              </ul>
            </div>

            <div className="bg-blue-900 text-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-lg font-bold mb-4">Library Rules</h3>
              <ul className="space-y-4 text-sm text-blue-100">
                <li className="flex items-start">
                  <i className="fa-solid fa-circle-check text-yellow-400 mr-3 mt-1"></i>
                  <span>Maintain silence at all times in the study zones.</span>
                </li>
                <li className="flex items-start">
                  <i className="fa-solid fa-circle-check text-yellow-400 mr-3 mt-1"></i>
                  <span>Food and drinks are not allowed inside the library.</span>
                </li>
                <li className="flex items-start">
                  <i className="fa-solid fa-circle-check text-yellow-400 mr-3 mt-1"></i>
                  <span>Students can borrow up to 3 books for 14 days.</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold mb-4">Digital Library App</h3>
              <p className="text-sm text-gray-600 mb-6">Download our mobile app to read e-books on the go.</p>
              <div className="flex flex-col gap-3">
                <button className="bg-black text-white px-4 py-2 rounded-lg flex items-center justify-center space-x-2 text-xs font-bold">
                  <i className="fa-brands fa-apple text-lg"></i>
                  <span>App Store</span>
                </button>
                <button className="bg-black text-white px-4 py-2 rounded-lg flex items-center justify-center space-x-2 text-xs font-bold">
                  <i className="fa-brands fa-google-play text-lg"></i>
                  <span>Play Store</span>
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Library;
