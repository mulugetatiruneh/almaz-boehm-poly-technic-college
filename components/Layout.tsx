
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { DEPARTMENTS } from '../constants';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/', icon: 'fa-house' },
    { name: 'Departments', path: '/departments', icon: 'fa-building-columns', hasDropdown: true },
    { name: 'Admissions', path: '/admissions', icon: 'fa-user-plus' },
    { name: 'Innovation', path: '/innovation', icon: 'fa-microchip' },
    { name: 'Extension', path: '/extension', icon: 'fa-industry' },
    { name: 'Notices', path: '/notices', icon: 'fa-bullhorn' },
    { name: 'Library', path: '/library', icon: 'fa-book-open' },
    { name: 'Gallery', path: '/gallery', icon: 'fa-image' },
    { name: 'About', path: '/about', icon: 'fa-circle-info' },
    { name: 'Contact', path: '/contact', icon: 'fa-paper-plane' },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <nav className="bg-blue-900 text-white sticky top-0 z-50 shadow-md">
        <div className="container mx-auto px-4 py-2 flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="bg-white rounded-full p-0.5 transform group-hover:scale-110 transition-transform duration-300 overflow-hidden shadow-sm">
              <img 
                src="logo.png" 
                alt="AB Polytech Logo" 
                className="w-12 h-12 object-contain"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  target.parentElement!.innerHTML = '<i class="fa-solid fa-graduation-cap text-blue-900 text-xl p-2"></i>';
                }}
              />
            </div>
            <div>
              <span className="text-xl font-bold block leading-none tracking-tight">AB POLYTECHNIC</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-blue-200 font-medium">College | abpolytech.edu.et</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-5 items-center">
            {navLinks.map((link) => (
              <div key={link.path} className="relative group">
                <Link
                  to={link.path}
                  className={`flex items-center text-[11px] font-bold uppercase tracking-wider hover:text-yellow-400 transition-colors py-2 ${
                    location.pathname === link.path ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-blue-50'
                  }`}
                >
                  <i className={`fa-solid ${link.icon} mr-1.5 opacity-70 group-hover:opacity-100 transition-opacity`}></i>
                  {link.name}
                  {link.hasDropdown && <i className="fa-solid fa-chevron-down ml-1 text-[9px] opacity-50"></i>}
                </Link>

                {link.hasDropdown && (
                  <div className="absolute left-0 mt-0 w-72 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-[100]">
                    <div className="bg-white text-gray-900 rounded-xl shadow-2xl border border-gray-100 overflow-hidden">
                      <div className="p-3 bg-gray-50 border-b border-gray-100">
                        <span className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Our Programs</span>
                      </div>
                      <div className="p-2 grid grid-cols-1">
                        {DEPARTMENTS.map((dept) => (
                          <Link 
                            key={dept.id} 
                            to="/departments" 
                            className="flex items-center p-3 hover:bg-blue-50 rounded-lg transition-colors group/item"
                          >
                            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center mr-3 group-hover/item:bg-blue-600 group-hover/item:text-white transition-colors">
                              <i className={`fa-solid ${dept.icon} text-sm`}></i>
                            </div>
                            <span className="text-xs font-bold text-gray-700 group-hover/item:text-blue-900">{dept.name}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-white focus:outline-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <i className={`fa-solid ${isMenuOpen ? 'fa-xmark' : 'fa-bars'} text-2xl`}></i>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-blue-800 border-t border-blue-700 animate-fadeIn overflow-y-auto max-h-[80vh]">
            {navLinks.map((link) => (
              <div key={link.path}>
                <Link
                  to={link.path}
                  className="flex items-center px-6 py-4 text-sm font-bold border-b border-blue-700 hover:bg-blue-700 transition-colors"
                  onClick={() => !link.hasDropdown && setIsMenuOpen(false)}
                >
                  <i className={`fa-solid ${link.icon} mr-4 w-5 text-center text-blue-300`}></i>
                  {link.name}
                </Link>
                {link.hasDropdown && (
                  <div className="bg-blue-900/50 py-2">
                    {DEPARTMENTS.map((dept) => (
                      <Link
                        key={dept.id}
                        to="/departments"
                        className="flex items-center px-12 py-3 text-xs text-blue-200 hover:text-white"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <i className={`fa-solid ${dept.icon} mr-3 w-4`}></i>
                        {dept.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-blue-950 text-white pt-12 pb-6">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
               <div className="bg-white rounded-full p-0.5 overflow-hidden">
                <img src="logo.png" alt="Logo" className="w-12 h-12 object-contain" />
              </div>
              <h3 className="text-xl font-bold">AB Polytechnic</h3>
            </div>
            <p className="text-blue-200 text-sm leading-relaxed">
              Empowering the workforce of tomorrow through excellence in technical training. Established to bridge the gap between education and industry in Ethiopia.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-yellow-500 uppercase text-xs tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-sm text-blue-100">
              <li><Link to="/about" className="hover:text-white">About Our History</Link></li>
              <li><Link to="/notices" className="hover:text-white">Latest Notices</Link></li>
              <li><Link to="/innovation" className="hover:text-white">Technology Work</Link></li>
              <li><Link to="/extension" className="hover:text-white">Industrial Extension</Link></li>
              <li><Link to="/admissions" className="hover:text-white">Apply Now</Link></li>
              <li><Link to="/library" className="hover:text-white">College Library</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-yellow-500 uppercase text-xs tracking-wider">Contact Us</h4>
            <ul className="space-y-2 text-sm text-blue-100">
              <li><i className="fa-solid fa-location-dot mr-2"></i> Bahir Dar, Ethiopia</li>
              <li><i className="fa-solid fa-phone mr-2"></i> +251 58 220 0000</li>
              <li><i className="fa-solid fa-envelope mr-2"></i> info@abpolytech.edu.et</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-yellow-500 uppercase text-xs tracking-wider">Newsletter</h4>
            <p className="text-xs text-blue-200 mb-4">Stay updated with latest college news and events.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-blue-900 border border-blue-800 rounded-l px-3 py-2 text-sm w-full focus:outline-none focus:ring-1 focus:ring-yellow-400 text-white"
              />
              <button className="bg-yellow-500 text-blue-950 px-4 py-2 rounded-r font-bold hover:bg-yellow-400 transition-colors">
                <i className="fa-solid fa-paper-plane"></i>
              </button>
            </div>
          </div>
        </div>
        <div className="border-t border-blue-900 mt-12 pt-6 text-center text-xs text-blue-300">
          &copy; {new Date().getFullYear()} AB Polytechnic College (abpolytech.edu.et). All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Layout;