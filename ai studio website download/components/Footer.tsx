import React from 'react';

const Footer: React.FC = () => {
  return (
    <>
      {/* Disclaimer Strip */}
      <div className="bg-jungle-teal text-white py-4 px-6 text-center relative z-20">
         <div className="container mx-auto text-sm font-medium animate-pulse">
            Disclaimer: If you aren't sure if you should call 999, you can call NHS 111 for advice.
         </div>
      </div>

      <footer className="relative bg-deep-green text-white overflow-hidden">
        {/* Wave Top Transition */}
        <div className="absolute top-0 left-0 w-full h-24 overflow-hidden z-0">
           <svg className="relative block w-[calc(100%+1.3px)] h-[100px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
              <path d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z" className="fill-deep-green"></path>
          </svg>
        </div>

        <div className="relative z-10 container mx-auto px-6 pt-32 pb-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
              <h2 className="text-3xl font-serif font-bold mb-4 text-white">George.</h2>
              <p className="max-w-md text-gray-300 font-light">
                Expert psychotherapy and coaching services tailored to your personal journey.
              </p>
            </div>

            <div className="text-center">
               <h3 className="text-2xl font-serif text-ivory mb-6">Take the first step towards supporting your mental health.</h3>
               <a 
                  href="https://cal.com" 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-block px-8 py-4 bg-jungle-teal hover:bg-white hover:text-deep-green text-white rounded-full transition-all duration-300 shadow-lg transform hover:-translate-y-1 font-medium"
               >
                  Book a Consultation
               </a>
            </div>
          </div>

          <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <p>&copy; {new Date().getFullYear()} George Psychotherapy. All rights reserved.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
               <span className="cursor-pointer hover:text-white transition">Privacy Policy</span>
               <span className="cursor-pointer hover:text-white transition">Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;