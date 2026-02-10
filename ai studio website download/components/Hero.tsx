import React from 'react';

const Hero: React.FC = () => {
  const scrollToEmail = () => {
    document.getElementById('email-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative pt-32 pb-20 px-6 min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-jungle-teal/5 to-transparent -z-10 rounded-l-[100px]"></div>
      
      <div className="container mx-auto max-w-5xl text-center">
        <h1 className="text-5xl md:text-7xl font-serif font-bold text-deep-green mb-8 leading-tight">
          Mental Health Care That <br/>
          <span className="text-jungle-teal italic">Actually Hears You</span>
        </h1>
        
        <p className="text-xl text-gray-600 mb-4 max-w-2xl mx-auto font-light">
          Specialised online therapy for first-generation adults and LGBTQIA+ individuals navigating identity, grief, trauma, and anxiety.
        </p>
        
        <div className="mb-10 inline-block px-4 py-1.5 rounded-full bg-ivory border border-deep-green/10 text-deep-green text-sm font-medium tracking-wide">
           <i className="fas fa-wifi mr-2 text-jungle-teal"></i> Online Only Practice
        </div>

        {/* Video Placeholder */}
        <div className="relative w-full aspect-video max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-2xl bg-gray-200 group cursor-pointer mb-12">
          <img 
            src="https://picsum.photos/1200/675?grayscale" 
            alt="Hero Background" 
            className="w-full h-full object-cover transition duration-700 group-hover:scale-105 opacity-80"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition">
            <div className="w-20 h-20 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 transition duration-300">
               <i className="fas fa-play text-jungle-teal text-2xl ml-1"></i>
            </div>
          </div>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <button 
            onClick={scrollToEmail}
            className="px-8 py-4 bg-transparent border-2 border-deep-green text-deep-green rounded-full font-medium hover:bg-deep-green hover:text-white transition-all duration-300 w-full sm:w-auto"
          >
            Get in Touch
          </button>
          <a 
            href="https://cal.com"
            target="_blank"
            rel="noreferrer"
            className="px-8 py-4 bg-jungle-teal text-white rounded-full font-medium hover:bg-pine-blue transition-all duration-300 shadow-lg hover:shadow-xl w-full sm:w-auto"
          >
            Book Consultation
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;