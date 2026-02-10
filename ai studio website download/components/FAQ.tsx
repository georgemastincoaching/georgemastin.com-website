import React, { useState } from 'react';
import { FAQS } from '../constants';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-ivory">
      <div className="container mx-auto px-6 max-w-3xl">
        <h2 className="text-4xl font-serif font-bold text-center text-deep-green mb-16">Frequently Asked Questions</h2>
        
        <div className="space-y-4">
          {FAQS.map((faq, index) => (
            <div 
              key={index} 
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-[0_0_20px_rgba(62,139,119,0.15)] transition-all duration-300 border border-gray-100"
            >
              <button 
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-8 py-6 text-left flex justify-between items-center focus:outline-none"
              >
                <span className={`text-lg font-medium ${openIndex === index ? 'text-jungle-teal' : 'text-gray-800'}`}>
                  {faq.question}
                </span>
                <i className={`fas fa-chevron-down transition-transform duration-300 ${openIndex === index ? 'rotate-180 text-jungle-teal' : 'text-gray-400'}`}></i>
              </button>
              
              <div 
                className={`px-8 transition-all duration-500 ease-in-out overflow-hidden ${
                  openIndex === index ? 'max-h-96 pb-6 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;