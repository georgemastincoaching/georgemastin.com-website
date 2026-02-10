import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import SocialProof from './components/SocialProof';
import Approach from './components/Approach';
import EmailSection from './components/EmailSection';
import FAQ from './components/FAQ';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import About from './components/About';
import HowItWorks from './components/HowItWorks';
import Resources from './components/Resources';
import { Page } from './types';

const WaveSeparator = () => (
    <div className="w-full h-16 overflow-hidden leading-none rotate-180 bg-white">
        <svg className="relative block w-[calc(100%+1.3px)] h-[80px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,2.92V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-jungle-teal opacity-20"></path>
        </svg>
    </div>
);

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.HOME);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case Page.HOME:
        return (
          <>
            <Hero />
            <SocialProof />
            <div className="bg-ivory pt-8">
                <WaveSeparator />
            </div>
            <Approach />
            
            {/* Latest Stories Carousel */}
            <div className="bg-white py-20 relative overflow-hidden">
                {/* Decorative Wave Background */}
                 <div className="absolute top-0 left-0 w-full opacity-10 pointer-events-none">
                    <svg viewBox="0 0 1440 320" xmlns="http://www.w3.org/2000/svg"><path fill="#3E8B77" fillOpacity="1" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,112C960,128,1056,160,1152,160C1248,160,1344,128,1392,112L1440,96L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"></path></svg>
                 </div>

               <div className="container mx-auto px-6 text-center relative z-10">
                  <h3 className="text-3xl font-serif text-deep-green mb-12">Latest Stories</h3>
                   
                   {/* Carousel Container */}
                   <div className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory hide-scrollbar">
                      {[1, 2, 3, 4, 5].map(i => (
                          <div key={i} className="min-w-[85%] md:min-w-[32%] snap-center aspect-[9/16] bg-gray-200 rounded-2xl overflow-hidden shadow-lg relative group cursor-pointer">
                             <img src={`https://picsum.photos/seed/portrait${i}/300/500`} className="w-full h-full object-cover transition duration-500 group-hover:scale-105" alt="Story"/>
                             <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition flex items-center justify-center">
                                <div className="w-14 h-14 bg-white/80 rounded-full flex items-center justify-center backdrop-blur-sm">
                                    <i className="fas fa-play text-jungle-teal ml-1"></i>
                                </div>
                             </div>
                             <div className="absolute bottom-4 left-4 text-white font-medium text-left">
                                <p className="text-sm opacity-90">Success Story</p>
                                <p className="text-lg font-bold">Client {i}</p>
                             </div>
                          </div>
                      ))}
                   </div>
                   
                   <button onClick={() => setCurrentPage(Page.TESTIMONIALS)} className="mt-12 px-8 py-3 border border-deep-green text-deep-green rounded-full font-medium hover:bg-deep-green hover:text-white transition-all">
                      Watch All Stories
                   </button>
               </div>
            </div>
            
            <WaveSeparator />
            <EmailSection />
            <FAQ />
          </>
        );
      case Page.ABOUT:
        return <About />;
      case Page.PRICES:
        return <Pricing />;
      case Page.TESTIMONIALS:
        return <Testimonials />;
      case Page.HOW_IT_WORKS:
        return <HowItWorks />;
      case Page.RESOURCES:
        return <Resources />;
      default:
        return <Hero />;
    }
  };

  return (
    <div className="font-sans text-deep-green antialiased selection:bg-jungle-teal selection:text-white">
      <Header currentPage={currentPage} setPage={setCurrentPage} />
      <main className="min-h-screen">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
};

export default App;