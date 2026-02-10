import React from 'react';
import { TEXT_TESTIMONIALS, PORTRAIT_VIDEO_PLACEHOLDER } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <div className="pt-32 bg-white">
        {/* Video Grid Section */}
        <section className="container mx-auto px-6 mb-24">
            <div className="text-center mb-16">
                <h2 className="text-4xl font-serif font-bold text-deep-green">Video Stories</h2>
                <p className="text-gray-500 mt-4">Hear directly from those who have walked this path.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="relative aspect-[9/16] rounded-2xl overflow-hidden group cursor-pointer shadow-md hover:shadow-xl transition-all duration-300 bg-gray-200">
                        <img src={`${PORTRAIT_VIDEO_PLACEHOLDER}?random=${i}`} alt={`Testimonial ${i}`} className="w-full h-full object-cover group-hover:scale-105 transition duration-500"/>
                        <div className="absolute inset-0 bg-black/20 flex items-center justify-center group-hover:bg-black/10 transition">
                            <div className="w-16 h-16 bg-white/30 backdrop-blur rounded-full flex items-center justify-center border border-white/50">
                                <i className="fas fa-play text-white ml-1 text-2xl"></i>
                            </div>
                        </div>
                        <div className="absolute bottom-6 left-6 text-white font-medium text-lg drop-shadow-md">
                            Client Story #{i}
                        </div>
                    </div>
                ))}
            </div>
            
            <div className="mt-12 text-center">
                <a href="#" className="inline-flex items-center gap-2 px-6 py-3 border border-jungle-teal text-jungle-teal rounded-full font-medium hover:bg-jungle-teal hover:text-white transition-all">
                    View more on Social Platform <i className="fas fa-external-link-alt text-xs ml-1"></i>
                </a>
            </div>
        </section>

        {/* Separator Wave */}
        <div className="w-full h-16 overflow-hidden leading-none bg-deep-green">
             <svg className="relative block w-[calc(100%+1.3px)] h-[80px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,2.92V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-white transform rotate-180 origin-center"></path>
            </svg>
        </div>

        {/* Text Carousel Section */}
        <section className="bg-deep-green pb-24 pt-12 text-white relative overflow-hidden">
            {/* Removed the blur-3xl blobs here as requested */}
            
            <div className="container mx-auto px-6 relative z-10">
                <h2 className="text-3xl font-serif font-bold text-white mb-12 text-center">In Their Own Words</h2>
                
                <div className="flex overflow-x-auto gap-8 pb-8 hide-scrollbar snap-x snap-mandatory">
                    {TEXT_TESTIMONIALS.map((t) => (
                        <div key={t.id} className="min-w-[300px] md:min-w-[400px] bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/10 snap-center flex flex-col justify-between hover:bg-white/15 transition">
                            <div className="mb-6">
                                <div className="flex gap-1 text-jungle-teal mb-4">
                                    {[1,2,3,4,5].map(s => <i key={s} className="fas fa-star text-sm"></i>)}
                                </div>
                                <p className="text-lg leading-relaxed italic font-light">"{t.text}"</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-jungle-teal flex items-center justify-center font-bold text-sm text-white">
                                    {t.author.charAt(0)}
                                </div>
                                <span className="font-medium text-sm text-gray-300">{t.author}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    </div>
  );
};

export default Testimonials;