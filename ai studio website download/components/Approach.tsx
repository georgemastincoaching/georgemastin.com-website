import React from 'react';

const Approach: React.FC = () => {
  const steps = [
    { num: '01.', title: 'Initial Consultation', desc: 'We meet to discuss your needs and ensure we are the right fit.' },
    { num: '02.', title: 'Building the Plan', desc: 'We co-create a tailored plan that blends coaching strategies with therapeutic depth.' },
    { num: '03.', title: 'Growth & Healing', desc: 'Through regular sessions, we work through blockages and move towards your goals.' }
  ];

  return (
    <section className="py-24 bg-ivory relative overflow-hidden">
       {/* Smaller Message Section Embedded */}
       <div className="container mx-auto px-6 mb-24">
         <div className="bg-white rounded-[3rem] p-8 md:p-16 shadow-xl flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/2">
               <img src="https://picsum.photos/seed/calm/600/400" alt="Calm environment" className="rounded-2xl w-full object-cover shadow-md" />
            </div>
            <div className="w-full md:w-1/2">
              <h3 className="text-2xl font-serif font-bold text-deep-green mb-4">Scheduling infrastructure for everyone</h3>
              <p className="text-gray-600 leading-relaxed">
                I understand that life is busy. My practice is designed to be flexible, accommodating your schedule while ensuring consistency in our work together. Whether you need evening slots or flexible online sessions, we find a rhythm that works.
              </p>
            </div>
         </div>
       </div>

      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
           <h2 className="text-4xl font-serif font-bold text-deep-green">My Approach</h2>
           <p className="text-gray-500 mt-4 max-w-2xl mx-auto">A structured yet flexible journey tailored to your personal growth.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100 group">
              <div className="text-5xl font-serif text-jungle-teal/30 font-bold mb-6 group-hover:text-jungle-teal/50 transition-colors">{step.num}</div>
              <h3 className="text-xl font-bold text-deep-green mb-3">{step.title}</h3>
              <p className="text-gray-600 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Approach;