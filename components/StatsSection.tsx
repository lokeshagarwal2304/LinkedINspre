import React from 'react';

// Data structure for the placement cards
interface Alumni {
  id: number;
  name: string;
  company: string;
  image: string;
  companyLogo?: string; // Optional if we want specific logo URLs, otherwise we style text
}

const ALUMNI_DATA: Alumni[] = [
  { id: 1, name: "Sarah L.", company: "Google", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&q=80" },
  { id: 2, name: "Michael C.", company: "Flipkart", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&q=80" },
  { id: 3, name: "Priya M.", company: "Amazon", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&q=80" },
  { id: 4, name: "David K.", company: "Cred", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&q=80" },
  { id: 5, name: "Emily R.", company: "Spotify", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&q=80" },
  { id: 6, name: "Rahul S.", company: "Swiggy", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&q=80" },
  { id: 7, name: "Jessica T.", company: "Uber", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&q=80" },
  { id: 8, name: "James W.", company: "Microsoft", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&q=80" }
];

// Duplicate for infinite scroll
const SCROLL_ITEMS = [...ALUMNI_DATA, ...ALUMNI_DATA];

export const StatsSection: React.FC = () => {
  return (
    <section className="w-full bg-[#fcfcfc] py-20 border-b border-gray-100 overflow-hidden">
      
      {/* Header Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center md:text-left flex flex-col md:flex-row justify-between items-end gap-6">
        <div className="max-w-2xl">
           <h2 className="text-4xl md:text-5xl font-bold text-growth-dark tracking-tight mb-4">
            <span className="text-growth-lime">26K+ Learners</span> <br />
            <span className="text-gray-900 text-3xl md:text-4xl">placed at top companies</span>
          </h2>
          <p className="text-gray-500 text-lg">
            Our alumni are leading teams at the world's most innovative organizations.
          </p>
        </div>
        
        {/* Decorative Badge */}
        <div className="hidden md:flex flex-col items-center justify-center p-4 bg-white rounded-xl shadow-lg border border-gray-100">
           <div className="text-3xl font-bold text-growth-dark">94%</div>
           <div className="text-xs text-gray-500 uppercase tracking-wide font-semibold">Career Hike</div>
        </div>
      </div>

      {/* Marquee Section */}
      <div className="relative w-full">
        {/* Gradient Masks for smooth fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#fcfcfc] to-transparent z-20 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#fcfcfc] to-transparent z-20 pointer-events-none"></div>
        
        {/* Moving Track */}
        <div className="flex w-max animate-scroll hover:[animation-play-state:paused]">
          {SCROLL_ITEMS.map((item, index) => (
            <div 
              key={`${item.id}-${index}`} 
              className="relative group mx-4 w-[200px] h-[260px] flex-shrink-0 bg-white rounded-xl overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.08)] hover:shadow-2xl transition-all duration-300 border border-gray-100"
            >
              {/* Image Section */}
              <div className="h-[75%] w-full overflow-hidden bg-gray-200">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-110"
                />
              </div>

              {/* Logo Section */}
              <div className="h-[25%] bg-white flex items-center justify-center border-t border-gray-50">
                {/* Simulated Logo using text for reliability, but styled to look like a brand */}
                <span className={`font-bold text-lg tracking-tight ${
                    ['Google', 'Microsoft', 'Visa'].includes(item.company) ? 'font-sans' : 
                    ['Uber', 'Spotify'].includes(item.company) ? 'tracking-tighter' : 'font-serif'
                  } text-gray-800 group-hover:text-black transition-colors`}>
                  {item.company}
                </span>
              </div>
              
              {/* Optional Overlay on Hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none flex flex-col justify-end pb-20 px-4">
                <span className="text-white font-medium text-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {item.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom tagline */}
      <div className="text-center mt-10">
         <p className="text-sm font-medium text-gray-400 uppercase tracking-widest">And thousands more hiring partners</p>
      </div>

    </section>
  );
};