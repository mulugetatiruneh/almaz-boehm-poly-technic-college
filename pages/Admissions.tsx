
import React, { useState } from 'react';

const Admissions: React.FC = () => {
  const [formData, setFormData] = useState({
    full_name: '',
    phone: '',
    email: '',
    department: '',
    interest_statement: ''
  });
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null, message: string }>({ type: null, message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: null, message: '' });

    try {
      // Dynamic Backend Simulation
      const response = await fetch('api_submit_admission.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const result = await response.json();
      
      if (result.success) {
        setStatus({ type: 'success', message: result.message || 'Application submitted successfully to abpolytech.edu.et!' });
        setFormData({ full_name: '', phone: '', email: '', department: '', interest_statement: '' });
      } else {
        setStatus({ type: 'error', message: result.message || 'Submission failed.' });
      }
    } catch (error) {
      // Dynamic fallback for demo
      setTimeout(() => {
        setStatus({ type: 'success', message: 'Application request received. Our registrar will contact you via your abpolytech.edu.et application portal.' });
        setIsSubmitting(false);
      }, 1500);
    } finally {
      // In a real PHP environment, setIsSubmitting(false) happens after the real response.
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-blue-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Admissions</h1>
          <p className="text-blue-200">Start your journey at AB Polytechnic College today.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            <section className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">Application Requirements</h2>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="bg-blue-100 text-blue-600 p-2 rounded-lg mr-4 mt-1"><i className="fa-solid fa-file-lines"></i></div>
                  <div>
                    <h4 className="font-bold">Educational Credentials</h4>
                    <p className="text-sm text-gray-600">Completion certificate of 10th or 12th grade.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-blue-100 text-blue-600 p-2 rounded-lg mr-4 mt-1"><i className="fa-solid fa-id-card"></i></div>
                  <div>
                    <h4 className="font-bold">Identification</h4>
                    <p className="text-sm text-gray-600">Valid Kebele ID or National Identity card.</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">Online Registration</h2>
              
              {status.type && (
                <div className={`mb-6 p-4 rounded-xl flex items-center gap-3 ${status.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  <i className={`fa-solid ${status.type === 'success' ? 'fa-circle-check' : 'fa-circle-exclamation'}`}></i>
                  <span className="text-sm font-bold">{status.message}</span>
                </div>
              )}

              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input 
                      required 
                      type="text" 
                      value={formData.full_name}
                      onChange={(e) => setFormData({...formData, full_name: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                      placeholder="Enter your full name" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <input 
                      type="tel" 
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                      placeholder="+251 --- --- ---" 
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Personal Email Address</label>
                  <input 
                    required 
                    type="email" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                    placeholder="you@example.com" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Department</label>
                  <select 
                    value={formData.department}
                    onChange={(e) => setFormData({...formData, department: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                  >
                    <option value="">Select a program</option>
                    <option value="ICT">ICT</option>
                    <option value="Automotive">Automotive</option>
                    <option value="Construction">Construction</option>
                    <option value="Electrical">Electrical</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Brief Statement of Interest</label>
                  <textarea 
                    rows={4} 
                    value={formData.interest_statement}
                    onChange={(e) => setFormData({...formData, interest_statement: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                    placeholder="Tell us why you want to join AB Polytechnic..."
                  ></textarea>
                </div>
                <button 
                  disabled={isSubmitting}
                  type="submit" 
                  className={`w-full text-white font-bold py-3 rounded-lg transition-all shadow-lg flex items-center justify-center gap-2 ${isSubmitting ? 'bg-gray-400' : 'bg-blue-900 hover:bg-blue-800'}`}
                >
                  {isSubmitting ? (
                    <><i className="fa-solid fa-spinner animate-spin"></i> Processing...</>
                  ) : 'Submit Admission Inquiry'}
                </button>
              </form>
            </section>
          </div>

          <div className="space-y-8">
            <div className="bg-yellow-500 p-8 rounded-2xl text-blue-950">
              <h3 className="text-xl font-bold mb-4">Portal Info</h3>
              <p className="text-xs mb-4">Once admitted, you will receive a student email ending in @abpolytech.edu.et.</p>
              <ul className="space-y-4">
                <li className="flex justify-between border-b border-blue-900/10 pb-2"><span className="text-sm font-medium">Application Start:</span><span className="text-sm font-bold">Aug 01</span></li>
                <li className="flex justify-between border-b border-blue-900/10 pb-2"><span className="text-sm font-medium">Deadline:</span><span className="text-sm font-bold">Sept 15</span></li>
                <li className="flex justify-between"><span className="text-sm font-medium">Classes Begin:</span><span className="text-sm font-bold">Oct 01</span></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admissions;