
import React from 'react';

const About: React.FC = () => {
  const coreValues = [
    {
      title: 'Excellence',
      description: 'Striving for the highest standards in training, research, and technical service delivery.',
      icon: 'fa-gem'
    },
    {
      title: 'Integrity',
      description: 'Maintaining transparency, accountability, and strong ethical principles in all our actions.',
      icon: 'fa-shield-halved'
    },
    {
      title: 'Innovation',
      description: 'Embracing creative solutions and modern technologies to solve industrial challenges.',
      icon: 'fa-lightbulb'
    },
    {
      title: 'Inclusivity',
      description: 'Ensuring equitable access to education regardless of background, gender, or physical ability.',
      icon: 'fa-people-group'
    },
    {
      title: 'Sustainability',
      description: 'Promoting environmentally friendly industrial practices and long-term economic stability.',
      icon: 'fa-leaf'
    },
    {
      title: 'Collaboration',
      description: 'Working closely with industry partners to bridge the gap between training and employment.',
      icon: 'fa-handshake'
    }
  ];

  return (
    <div className="animate-fadeIn">
      {/* Header */}
      <div className="bg-gray-100 py-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-900 skew-x-12 translate-x-1/2 hidden md:block opacity-5"></div>
        <div className="container mx-auto px-4 relative flex flex-col md:flex-row items-center gap-12">
          <div className="flex-grow">
            <h1 className="text-4xl md:text-5xl font-extrabold text-blue-900 mb-6">About AB Polytechnic</h1>
            <p className="text-lg text-gray-600 max-w-2xl leading-relaxed">
              Founded with a vision to revolutionize vocational training, AB Polytechnic College stands as a beacon of excellence in technical education in Ethiopia.
            </p>
          </div>
          <div className="flex-shrink-0">
             <div className="bg-white p-6 rounded-full shadow-xl border border-blue-50">
                <img src="logo.png" alt="Official Logo" className="w-48 h-48 object-contain" />
             </div>
          </div>
        </div>
      </div>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
              <i className="fa-solid fa-bullseye text-2xl"></i>
            </div>
            <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed">
              To provide high-quality, relevant, and accessible technical and vocational training that meets the needs of industry and empowers individuals at abpolytech.edu.et.
            </p>
          </div>
          <div className="bg-blue-900 text-white p-10 rounded-3xl shadow-xl">
            <div className="w-12 h-12 bg-blue-800 text-yellow-400 rounded-xl flex items-center justify-center mb-6">
              <i className="fa-solid fa-eye text-2xl"></i>
            </div>
            <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
            <p className="text-blue-100 leading-relaxed">
              To be the leading polytechnic college in the region, recognized for producing ethical and innovative professionals who drive economic transformation.
            </p>
          </div>
        </div>
      </section>

      {/* History */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl text-center">
           <h2 className="text-3xl font-bold mb-12">Our Journey</h2>
           <p className="text-gray-600 mb-12">AB Polytechnic College has evolved since 1999 to become a digitally-focused technical hub.</p>
        </div>
      </section>
    </div>
  );
};

export default About;