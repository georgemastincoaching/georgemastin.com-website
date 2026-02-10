import React from 'react';
import { SOCIAL_PROOF_LOGOS } from '../constants';

const SocialProof: React.FC = () => {
  // Duplicate logos to create seamless loop
  const marqueeLogos = [...SOCIAL_PROOF_LOGOS, ...SOCIAL_PROOF_LOGOS, ...SOCIAL_PROOF_LOGOS, ...SOCIAL_PROOF_LOGOS];

  return (
    <div className="relative bg-jungle-teal">
        <section className="py-5 border-t border-white/10 overflow-hidden relative">
            <div className="flex items-center gap-16 animate-marquee whitespace-nowrap">
                {marqueeLogos.map((logo, index) => (
                <div key={index} className="flex items-center gap-4 group cursor-default">
                    <div className="w-1.5 h-1.5 rounded-full bg-white opacity-50"></div>
                    <span className="text-xl font-serif text-white/90 font-medium tracking-wide">{logo}</span>
                </div>
                ))}
            </div>
            
            {/* Gradient fade on edges */}
            <div className="absolute top-0 left-0 h-full w-24 bg-gradient-to-r from-jungle-teal to-transparent pointer-events-none"></div>
            <div className="absolute top-0 right-0 h-full w-24 bg-gradient-to-l from-jungle-teal to-transparent pointer-events-none"></div>
        </section>
        
        {/* Uniform Wave - Much shorter to fix thickness */}
        <div className="w-full h-8 overflow-hidden leading-none relative -bottom-1">
            <svg className="block w-full h-full" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                 <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,2.92V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-ivory transform rotate-180 origin-center"></path>
            </svg>
        </div>
    </div>
  );
};

export default SocialProof;