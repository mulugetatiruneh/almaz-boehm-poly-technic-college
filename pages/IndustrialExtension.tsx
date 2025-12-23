
import React from 'react';
import { EXTENSION_SERVICES } from '../constants';

const IndustrialExtension: React.FC = () => {
  return (
    <div className="bg-white min-h-screen animate-fadeIn">
      {/* Hero */}
      <div className="relative py-24 bg-blue-950 text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=2000" 
            alt="Industry BG" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-5xl font-bold mb-6">Industrial Extension Services</h1>
          <p className="text-blue-200 max-w-3xl mx-auto text-lg">
            Bridging the gap between the classroom and the factory floor. We provide technical support, consultancy, and short-term training to drive local industrial growth.
          </p>
        </div>
      </div>

      {/* Services Pillars */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {EXTENSION_SERVICES.map((service) => (
              <div key={service.id} className="p-10 rounded-3xl border border-gray-100 hover:border-blue-200 hover:bg-blue-50/30 transition-all group">
                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <i className={`fa-solid ${service.icon} text-2xl`}></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  {service.description}
                </p>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-blue-50">
                  <p className="text-[10px] font-black text-blue-900 uppercase tracking-widest mb-2">Proven Track Record</p>
                  <p className="text-sm font-bold text-gray-700">{service.benefit}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-4xl font-bold text-blue-900 mb-8">Our Approach to Industrial Growth</h2>
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-yellow-500 text-blue-950 flex items-center justify-center font-bold text-xl">1</div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Needs Assessment</h4>
                    <p className="text-gray-600">We visit industries to identify production bottlenecks and skill gaps.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-yellow-500 text-blue-950 flex items-center justify-center font-bold text-xl">2</div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Tailored Solution Design</h4>
                    <p className="text-gray-600">Our experts develop custom training modules or technical blueprints.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-yellow-500 text-blue-950 flex items-center justify-center font-bold text-xl">3</div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Hands-on Implementation</h4>
                    <p className="text-gray-600">On-site execution and mentoring until results are achieved.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=600" className="rounded-2xl shadow-lg mt-8" />
              <img src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=600" className="rounded-2xl shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Success Numbers */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="text-5xl font-bold text-yellow-500 mb-2">200+</p>
            <p className="text-sm uppercase tracking-widest text-blue-200">MSMEs Supported</p>
          </div>
          <div>
            <p className="text-5xl font-bold text-yellow-500 mb-2">45</p>
            <p className="text-sm uppercase tracking-widest text-blue-200">Industrial Partners</p>
          </div>
          <div>
            <p className="text-5xl font-bold text-yellow-500 mb-2">1.2k</p>
            <p className="text-sm uppercase tracking-widest text-blue-200">Workers Trained</p>
          </div>
          <div>
            <p className="text-5xl font-bold text-yellow-500 mb-2">15%</p>
            <p className="text-sm uppercase tracking-widest text-blue-200">Efficiency Boost</p>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl bg-gray-50 rounded-3xl p-12 text-center shadow-sm border border-gray-100">
          <h2 className="text-3xl font-bold text-blue-900 mb-6">Request Technical Support</h2>
          <p className="text-gray-600 mb-10">
            Does your enterprise need technical expertise or staff training? Reach out to our Industrial Extension department today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-blue-900 text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:bg-blue-800 transition-all">
              Request Consultancy
            </button>
            <button className="bg-white border-2 border-blue-900 text-blue-900 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-all">
              Download Service Catalog
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default IndustrialExtension;
