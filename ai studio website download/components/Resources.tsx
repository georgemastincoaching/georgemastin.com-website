import React from 'react';

const Resources: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-soft-gray min-h-screen">
      <div className="container mx-auto px-6 max-w-4xl">
         <h1 className="text-4xl font-serif font-bold text-deep-green mb-12">Common Resources</h1>
         
         <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 mb-8">
            <h2 className="text-2xl font-bold text-deep-green mb-4">Crisis Support</h2>
            <p className="text-gray-600 mb-6">If you are in a mental health crisis, please reach out to these organizations immediately.</p>
            <div className="flex flex-col gap-4">
                <a href="https://www.mind.org.uk/information-support/guides-to-support-and-services/crisis-services/how-to-get-help-in-a-mental-health-crisis/" target="_blank" rel="noreferrer" className="flex items-center justify-between p-4 bg-ivory rounded-xl hover:bg-gray-100 transition group">
                    <span className="font-medium text-deep-green">Mind.org.uk - Crisis Guide</span>
                    <i className="fas fa-external-link-alt text-gray-400 group-hover:text-jungle-teal"></i>
                </a>
                <a href="https://www.nhs.uk/service-search/mental-health/find-an-urgent-mental-health-helpline" target="_blank" rel="noreferrer" className="flex items-center justify-between p-4 bg-ivory rounded-xl hover:bg-gray-100 transition group">
                    <span className="font-medium text-deep-green">NHS Urgent Mental Health Helpline</span>
                    <i className="fas fa-external-link-alt text-gray-400 group-hover:text-jungle-teal"></i>
                </a>
            </div>
         </div>

         <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold text-deep-green mb-4">Recommended Reading</h2>
             <ul className="space-y-4">
                {["The Body Keeps the Score", "Attached", "Maybe You Should Talk to Someone"].map((book, i) => (
                    <li key={i} className="flex items-center gap-4 text-gray-700">
                        <i className="fas fa-book text-jungle-teal"></i>
                        <span>{book}</span>
                    </li>
                ))}
             </ul>
         </div>
      </div>
    </div>
  );
};

export default Resources;