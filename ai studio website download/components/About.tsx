import React from 'react';
import { THERAPIST_IMAGE } from '../constants';

const About: React.FC = () => {
  return (
    <div className="pt-32 pb-20 bg-ivory">
      <div className="container mx-auto px-6">
        <h1 className="text-5xl font-serif font-bold text-deep-green mb-12 text-center">About George</h1>
        
        {/* Large Video */}
        <div className="w-full aspect-video rounded-[3rem] overflow-hidden shadow-2xl mb-16 relative group cursor-pointer bg-gray-800">
             <img src="https://picsum.photos/seed/aboutgeo/1600/900" className="w-full h-full object-cover opacity-80" alt="About Video Cover" />
             <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 bg-white/90 rounded-full flex items-center justify-center shadow-lg transition transform group-hover:scale-110">
                    <i className="fas fa-play text-deep-green text-3xl ml-2"></i>
                </div>
             </div>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start max-w-6xl mx-auto">
            <div className="space-y-6 text-lg text-gray-600 leading-relaxed font-light">
                <p>
                    <span className="text-4xl float-left mr-3 mt-[-10px] font-serif text-jungle-teal">H</span>
                    ello, I'm George. My journey into psychotherapy began with a deep curiosity about the human experience. With a background in NHS coaching and a rigorous academic foundation, I strive to bridge the gap between clinical expertise and genuine human connection.
                </p>
                <p>
                    I believe that true healing comes from a balance of understanding our past and actively designing our future. My practice is built on the principles of person-centred therapy, integrated with practical coaching tools that empower you to take actionable steps forward.
                </p>
                <p>
                    Whether you are dealing with anxiety, navigating identity, or simply feeling 'stuck', my goal is to provide a safe, non-judgmental space where you can be your authentic self.
                </p>
                
                <div className="pt-8">
                     <h3 className="text-xl font-serif font-bold text-deep-green mb-4">Certifications</h3>
                     <ul className="list-disc pl-5 space-y-2 text-gray-700 font-medium">
                        <li>BACP Member</li>
                        <li>NHS Health Coach</li>
                        <li>Yoga 200hr RYT</li>
                     </ul>
                </div>
            </div>

            <div className="bg-white p-8 rounded-[2rem] shadow-lg sticky top-32">
                 <img src={THERAPIST_IMAGE} alt="George" className="w-32 h-32 rounded-full object-cover mx-auto mb-6 shadow-md" />
                 <h3 className="text-2xl font-serif font-bold text-center text-deep-green mb-2">Let's Connect</h3>
                 <p className="text-center text-gray-500 mb-8">
                    I am currently accepting new clients for <span className="font-bold text-jungle-teal">online sessions only</span>.
                 </p>
                 
                 <div className="space-y-4">
                    <a href="mailto:george@example.com" className="flex items-center justify-center gap-3 w-full py-3 bg-soft-gray rounded-xl hover:bg-gray-200 transition">
                        <i className="far fa-envelope text-deep-green"></i> george@example.com
                    </a>
                    <a href="https://cal.com" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-3 w-full py-3 bg-deep-green text-white rounded-xl hover:bg-jungle-teal transition shadow-lg">
                        <i className="far fa-calendar-alt"></i> Book Free Consultation
                    </a>
                 </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default About;