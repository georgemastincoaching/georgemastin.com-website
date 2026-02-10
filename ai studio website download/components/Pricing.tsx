import React from 'react';
import { PRICING_MODELS } from '../constants';

const Pricing: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-deep-green mb-8">Cost</h2>
          
          <div className="bg-ivory border border-jungle-teal/20 rounded-2xl p-6 md:p-8 max-w-2xl mx-auto shadow-sm">
             <h3 className="text-xl font-bold text-deep-green mb-4">Session Rates</h3>
             <div className="flex flex-col md:flex-row justify-center gap-4 md:gap-12 text-lg">
                <div className="flex flex-col items-center">
                   <span className="font-medium text-gray-500 text-sm uppercase tracking-wide">Daytime (9am - 5pm)</span>
                   <span className="text-3xl font-serif font-bold text-jungle-teal">£50</span>
                </div>
                <div className="hidden md:block w-px bg-gray-300"></div>
                <div className="flex flex-col items-center">
                   <span className="font-medium text-gray-500 text-sm uppercase tracking-wide">Evening (5pm - 8pm)</span>
                   <span className="text-3xl font-serif font-bold text-jungle-teal">£60</span>
                </div>
             </div>
          </div>
          
          <p className="text-gray-500 mt-8 max-w-2xl mx-auto">
             I offer two ways to engage with therapy. The difference is not the cost per session, but how we manage the schedule.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {PRICING_MODELS.map((model, idx) => (
            <div 
              key={idx} 
              className="bg-ivory rounded-[2rem] p-8 md:p-12 border border-gray-100 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <h3 className="text-2xl font-serif font-bold mb-2 text-deep-green">
                {model.title}
              </h3>
              <div className="text-xl font-medium mb-8 text-jungle-teal">{model.price}</div>

              <ul className="space-y-4 mb-10 min-h-[160px]">
                {model.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <i className="fas fa-check mt-1 text-jungle-teal"></i>
                    <span className="text-sm font-medium text-gray-700">{feat}</span>
                  </li>
                ))}
              </ul>

              <a 
                href="https://cal.com"
                target="_blank"
                rel="noreferrer"
                className="block w-full py-4 rounded-xl text-center font-bold bg-deep-green text-white hover:bg-jungle-teal transition-all"
              >
                Choose {model.title}
              </a>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gray-50 rounded-2xl p-6 text-center text-sm text-gray-500 max-w-2xl mx-auto border border-gray-100">
           <p className="font-semibold mb-2">Cancellation Policy</p>
           <p>For PAYG, 48 hours notice is required. For Subscription models, your subscription is cancelled and you are refunded the remaining sessions if you miss 2 sessions without explanation.</p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;