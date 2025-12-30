import React, { useRef } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';

interface LearnerStory {
  id: number;
  name: string;
  role: string;
  company: string;
  companyLogo: string; // Using text/icon placeholder if no specific logo
  image: string;
}

const SUCCESS_STORIES: LearnerStory[] = [
  {
    id: 1,
    name: "Aditya S.",
    role: "Senior Product Manager",
    company: "Razorpay",
    companyLogo: "https://upload.wikimedia.org/wikipedia/commons/8/89/Razorpay_logo.svg",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&q=80"
  },
  {
    id: 2,
    name: "Sneha K.",
    role: "Growth Marketing Lead",
    company: "Cred",
    companyLogo: "CRED",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&q=80"
  },
  {
    id: 3,
    name: "Arjun M.",
    role: "UX Researcher",
    company: "Swiggy",
    companyLogo: "SWIGGY",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&q=80"
  },
  {
    id: 4,
    name: "Pooja R.",
    role: "Data Scientist",
    company: "Microsoft",
    companyLogo: "MICROSOFT",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&q=80"
  },
  {
    id: 5,
    name: "Vikram S.",
    role: "Founder's Office",
    company: "Zomato",
    companyLogo: "ZOMATO",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&q=80"
  },
  {
    id: 6,
    name: "Ananya G.",
    role: "Brand Manager",
    company: "Nykaa",
    companyLogo: "NYKAA",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&q=80"
  }
];

export const LearnersCarousel: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 320; // card width + gap
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="w-full bg-white py-20 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold tracking-[0.2em] text-growth-lime uppercase mb-3 block">
              Success Stories
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-growth-dark leading-tight">
              Our Learners at <br className="hidden md:block"/> Leading Companies
            </h2>
          </div>
          
          {/* Navigation Controls */}
          <div className="flex gap-3">
            <button 
              onClick={() => scroll('left')}
              className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-growth-dark hover:border-growth-dark hover:text-white transition-all duration-300 group"
              aria-label="Scroll left"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600 group-hover:text-white" />
            </button>
            <button 
              onClick={() => scroll('right')}
              className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-growth-dark hover:border-growth-dark hover:text-white transition-all duration-300 group"
              aria-label="Scroll right"
            >
              <ArrowRight className="w-5 h-5 text-gray-600 group-hover:text-white" />
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div 
          ref={scrollRef}
          className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory no-scrollbar"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {SUCCESS_STORIES.map((story) => (
            <div 
              key={story.id}
              className="min-w-[280px] w-[280px] md:min-w-[320px] md:w-[320px] bg-white border border-gray-200 rounded-2xl p-6 flex flex-col justify-between snap-center group hover:border-growth-lime/50 transition-colors duration-300"
            >
              <div className="flex flex-col gap-4">
                {/* Profile Image */}
                <div className="relative">
                  <img 
                    src={story.image} 
                    alt={story.name} 
                    className="w-20 h-20 rounded-2xl object-cover shadow-sm"
                  />
                  <div className="absolute -bottom-2 -right-2 bg-white p-1.5 rounded-lg border border-gray-100 shadow-sm">
                    <div className="w-6 h-6 bg-growth-light rounded flex items-center justify-center">
                       <ArrowUpRight className="w-3 h-3 text-growth-dark" />
                    </div>
                  </div>
                </div>

                {/* Name & Role */}
                <div>
                  <h3 className="text-xl font-bold text-growth-dark">{story.name}</h3>
                  <p className="text-sm font-medium text-gray-500 mt-1">{story.role}</p>
                </div>
              </div>

              {/* Footer / Company */}
              <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold mb-1">Works at</p>
                  <p className="font-bold text-growth-dark">{story.company}</p>
                </div>
                {/* Visual indicator that this is a success story */}
                <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                   <ArrowRight className="w-4 h-4 text-growth-dark" />
                </div>
              </div>
            </div>
          ))}
          
          {/* Spacer for right padding in scroll view */}
          <div className="min-w-[1px] w-[1px]"></div>
        </div>

      </div>
    </section>
  );
};