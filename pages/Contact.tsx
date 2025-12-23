
import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="animate-fadeIn">
      {/* Hero Header */}
      <div className="bg-blue-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
          <p className="text-blue-200">We're here to answer your questions. Visit abpolytech.edu.et for more.</p>
        </div>
      </div>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info Cards */}
            <div className="space-y-6">
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex items-start">
                <div className="bg-blue-100 text-blue-600 w-12 h-12 rounded-xl flex items-center justify-center mr-6 shrink-0">
                  <i className="fa-solid fa-phone"></i>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Call Us</h3>
                  <p className="text-sm text-gray-600 mb-2">Main Office Reception</p>
                  <p className="text-blue-900 font-bold">+251 58 220 0000</p>
                </div>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex items-start">
                <div className="bg-blue-100 text-blue-600 w-12 h-12 rounded-xl flex items-center justify-center mr-6 shrink-0">
                  <i className="fa-solid fa-envelope"></i>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Email Us</h3>
                  <p className="text-sm text-gray-600 mb-2">Official Communications</p>
                  <p className="text-blue-900 font-bold">info@abpolytech.edu.et</p>
                  <p className="text-blue-900 font-bold">registrar@abpolytech.edu.et</p>
                </div>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex items-start">
                <div className="bg-blue-100 text-blue-600 w-12 h-12 rounded-xl flex items-center justify-center mr-6 shrink-0">
                  <i className="fa-solid fa-location-dot"></i>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Visit Us</h3>
                  <p className="text-sm text-gray-600 mb-2">Campus Location</p>
                  <p className="text-gray-800">Bahir Dar, Ethiopia</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100">
                <h2 className="text-2xl font-bold mb-8 text-gray-900">Send us a Message</h2>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Your Name</label>
                      <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all outline-none" placeholder="John Doe" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                      <input type="email" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all outline-none" placeholder="john@example.com" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                    <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all outline-none" placeholder="How can we help?" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                    <textarea rows={5} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all outline-none resize-none" placeholder="Write your message here..."></textarea>
                  </div>
                  <button className="bg-blue-900 text-white font-bold py-4 px-8 rounded-xl hover:bg-blue-800 transition-all shadow-lg flex items-center justify-center space-x-2 w-full md:w-auto">
                    <span>Send Message</span>
                    <i className="fa-solid fa-paper-plane text-xs"></i>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-[400px] w-full bg-gray-200 flex items-center justify-center text-gray-500 overflow-hidden grayscale contrast-125">
        <div className="text-center">
          <i className="fa-solid fa-map-location-dot text-5xl mb-4"></i>
          <p className="font-medium">Interactive Map Placeholder</p>
          <p className="text-xs">AB Polytechnic Campus, Bahir Dar</p>
        </div>
      </section>
    </div>
  );
};

export default Contact;