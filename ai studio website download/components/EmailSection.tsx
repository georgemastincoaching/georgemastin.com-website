import React, { useState } from 'react';
import { THERAPIST_IMAGE } from '../constants';

const EmailSection: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Message sent! (Simulation)');
  };

  return (
    <section id="email-section" className="py-24 bg-soft-gray">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row">
          
          {/* Image Side */}
          <div className="w-full md:w-5/12 relative">
            <img 
              src={THERAPIST_IMAGE} 
              alt="George Therapist" 
              className="w-full h-full object-cover min-h-[400px]" 
            />
            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/60 to-transparent p-8">
               <h3 className="text-white font-serif text-2xl font-bold">Let me help you.</h3>
               <p className="text-white/80 text-sm mt-2">Reach out directly via email.</p>
            </div>
          </div>

          {/* Form Side */}
          <div className="w-full md:w-7/12 p-8 md:p-12 lg:p-16 flex flex-col justify-center">
            <h3 className="text-3xl font-serif text-deep-green mb-6">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                <input 
                  type="text" 
                  required
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-jungle-teal focus:ring-2 focus:ring-jungle-teal/20 outline-none transition"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input 
                  type="email" 
                  required
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-jungle-teal focus:ring-2 focus:ring-jungle-teal/20 outline-none transition"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea 
                  rows={4}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-jungle-teal focus:ring-2 focus:ring-jungle-teal/20 outline-none transition resize-none"
                  placeholder="How can I help?"
                  value={formData.message}
                  onChange={e => setFormData({...formData, message: e.target.value})}
                />
              </div>
              <button 
                type="submit" 
                className="w-full py-4 bg-deep-green text-white rounded-xl font-medium hover:bg-jungle-teal transition-colors shadow-lg"
              >
                Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default EmailSection;