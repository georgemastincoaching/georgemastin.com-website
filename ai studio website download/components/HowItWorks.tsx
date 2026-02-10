import React, { useState } from 'react';

const HowItWorks: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Message sent from How It Works page!');
  };

  return (
    <div className="pt-32 pb-24 bg-white">
      <div className="container mx-auto px-6 max-w-4xl">
         <h1 className="text-5xl font-serif font-bold text-deep-green mb-16 text-center">How Therapy Works</h1>
         
         <div className="space-y-24 mb-24">
            {/* Section 1 */}
            <div className="flex flex-col md:flex-row items-center gap-12">
                <div className="w-full md:w-1/2">
                    <img src="https://picsum.photos/seed/talking/600/400" alt="Talking therapy" className="rounded-3xl shadow-xl w-full" />
                </div>
                <div className="w-full md:w-1/2">
                    <h2 className="text-3xl font-serif font-bold text-jungle-teal mb-4">The Conversation</h2>
                    <p className="text-gray-600 leading-relaxed text-lg">
                        It starts with a conversation via video link. Not just chatting, but deep, intentional dialogue designed to uncover patterns in your thinking and behavior. We create a safe container where nothing is off-limits.
                    </p>
                </div>
            </div>

            {/* Section 2 */}
            <div className="flex flex-col md:flex-row-reverse items-center gap-12">
                <div className="w-full md:w-1/2">
                    <img src="https://picsum.photos/seed/balance/600/400" alt="Balance" className="rounded-3xl shadow-xl w-full" />
                </div>
                <div className="w-full md:w-1/2">
                    <h2 className="text-3xl font-serif font-bold text-jungle-teal mb-4">Informative & Engaging</h2>
                    <p className="text-gray-600 leading-relaxed text-lg">
                        I strike a balance between being informative—sharing psychological insights and tools—and being engaging. Therapy shouldn't be dry; it's a dynamic process of discovery. We use visual aids, metaphors, and practical exercises.
                    </p>
                </div>
            </div>

            {/* Section 3 */}
            <div className="flex flex-col md:flex-row items-center gap-12">
                <div className="w-full md:w-1/2">
                    <img src="https://picsum.photos/seed/reflection/600/400" alt="Reflection" className="rounded-3xl shadow-xl w-full" />
                </div>
                <div className="w-full md:w-1/2">
                    <h2 className="text-3xl font-serif font-bold text-jungle-teal mb-4">The Reflection</h2>
                    <p className="text-gray-600 leading-relaxed text-lg">
                        Between sessions is where the real work happens. We focus on integrating the insights from our conversations into your daily life. It is a time for reflection, testing new behaviors, and noticing the shifts in your perspective.
                    </p>
                </div>
            </div>
         </div>

         {/* CTA / Form */}
         <div className="bg-ivory p-8 md:p-12 rounded-[3rem] text-center border border-gray-100 shadow-sm">
             <h2 className="text-3xl font-serif font-bold text-deep-green mb-6">Ready to start?</h2>
             <p className="text-gray-600 max-w-2xl mx-auto mb-8">
                Send me a message to begin your online therapy journey.
             </p>
             
             <form onSubmit={handleSubmit} className="max-w-xl mx-auto space-y-4 text-left">
                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                   <input 
                      type="text" 
                      required
                      placeholder="Your Name"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 focus:border-jungle-teal focus:ring-1 focus:ring-jungle-teal outline-none transition"
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                   />
                </div>
                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                   <input 
                      type="email" 
                      required
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 focus:border-jungle-teal focus:ring-1 focus:ring-jungle-teal outline-none transition"
                      value={formData.email}
                      onChange={e => setFormData({...formData, email: e.target.value})}
                   />
                </div>
                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                   <textarea 
                      rows={3}
                      required
                      placeholder="How can I help?"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 focus:border-jungle-teal focus:ring-1 focus:ring-jungle-teal outline-none transition resize-none"
                      value={formData.message}
                      onChange={e => setFormData({...formData, message: e.target.value})}
                   />
                </div>
                <div className="pt-4">
                    <button 
                        type="submit" 
                        className="w-full py-3.5 bg-deep-green text-white rounded-full font-medium shadow-lg hover:shadow-xl hover:bg-jungle-teal transition transform hover:-translate-y-1"
                    >
                        Send Message
                    </button>
                </div>
             </form>
         </div>

      </div>
    </div>
  );
};

export default HowItWorks;