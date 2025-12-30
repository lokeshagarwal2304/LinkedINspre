import React from 'react';
import { Video, Users, Target, BarChart, CheckCircle2, ArrowRight } from 'lucide-react';

export const UpskillSection: React.FC = () => {
  return (
    <section className="w-full bg-gray-50 py-24 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column: Copy */}
          <div className="flex flex-col gap-6">
            <span className="text-sm font-bold tracking-widest text-growth-lime uppercase">
              For Enterprise
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-growth-dark leading-tight">
              Upskill your Team; <br />
              <span className="text-gray-500">Upscale your Business.</span>
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
              Elevate your team's capabilities with our tailored training programs. From Generative AI to Product Management, we help teams build the future with LinkedInspire.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <button className="px-8 py-4 bg-growth-dark text-white font-bold rounded-lg hover:bg-black transition-all flex items-center justify-center gap-2">
                Upskill My Team
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="px-8 py-4 bg-white text-growth-dark border border-gray-300 font-bold rounded-lg hover:bg-gray-100 transition-all">
                Download Brochure
              </button>
            </div>

            {/* Trust Badges */}
            <div className="flex items-center gap-6 mt-8 text-sm text-gray-500 font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-growth-lime" />
                <span>GST Compliant Invoice</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-growth-lime" />
                <span>Team Analytics</span>
              </div>
            </div>
          </div>

          {/* Right Column: Feature Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-6">
                <Video className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-growth-dark mb-2">Self-paced Learning</h3>
              <p className="text-gray-500 text-sm">Access to premium recorded content for flexible upskilling.</p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center mb-6">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-growth-dark mb-2">Live Mentorship</h3>
              <p className="text-gray-500 text-sm">Interactive sessions with industry leaders to solve real problems.</p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center mb-6">
                <Target className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-growth-dark mb-2">Custom Paths</h3>
              <p className="text-gray-500 text-sm">Curriculum tailored to your specific business goals and tech stack.</p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-orange-50 rounded-lg flex items-center justify-center mb-6">
                <BarChart className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-growth-dark mb-2">Impact Analytics</h3>
              <p className="text-gray-500 text-sm">Track progress and measure ROI with detailed dashboards.</p>
            </div>
          </div>
        </div>

        {/* Brand Strip */}
        <div className="mt-24 border-t border-gray-200 pt-12">
           <p className="text-center text-sm font-semibold text-gray-400 uppercase tracking-widest mb-8">
             Brands in Collaboration
           </p>
           <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-60 grayscale">
              <span className="text-2xl font-bold text-gray-800">Google</span>
              <span className="text-2xl font-bold text-gray-800 tracking-tighter">Uber</span>
              <span className="text-2xl font-serif font-bold text-gray-800">Medium</span>
              <span className="text-2xl font-bold text-gray-800">OYO</span>
              <span className="text-2xl font-bold text-gray-800 tracking-tight">CRED</span>
              <span className="text-2xl font-bold text-gray-800">Swiggy</span>
           </div>
        </div>

      </div>
    </section>
  );
};