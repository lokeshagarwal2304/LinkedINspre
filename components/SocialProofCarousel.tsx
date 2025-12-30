import React, { useRef } from 'react';
import { Linkedin, ThumbsUp, MessageSquare, ArrowLeft, ArrowRight, Heart } from 'lucide-react';

interface SocialPost {
  id: number;
  name: string;
  role: string;
  avatar: string;
  content: string;
  tags: string[];
}

const POSTS: SocialPost[] = [
  {
    id: 1,
    name: "Rohan Das",
    role: "Product Designer @ Zoho",
    avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop",
    content: "Just finished the UI/UX cohort at LinkedInspire. The mentorship was unlike anything I've experienced before. We didn't just learn theory; we solved real problems. Big thanks to the mentors!",
    tags: ["#Design", "#Growth", "#Learning"]
  },
  {
    id: 2,
    name: "Karthik Iyer",
    role: "Marketing Manager",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop",
    content: "Transitioning from sales to marketing seemed daunting until I found this program. The Generative AI for Marketers workshop completely changed my workflow. I'm now saving 15 hours a week!",
    tags: ["#Marketing", "#AI", "#CareerPivot"]
  },
  {
    id: 3,
    name: "Meera Nair",
    role: "Founder, TechStart",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop",
    content: "As a founder, you need to wear many hats. LinkedInspire's crash course on scalable business models gave me the clarity I needed to pitch to investors next week. Wish I had done this sooner.",
    tags: ["#Startup", "#FounderLife"]
  },
  {
    id: 4,
    name: "Siddharth V.",
    role: "SDE II @ Amazon",
    avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&h=100&fit=crop",
    content: "The system design deeper dives were incredible. It's rare to find content that caters to senior engineers looking to break into staff roles.",
    tags: ["#Engineering", "#SystemDesign"]
  },
  {
    id: 5,
    name: "Priya Sharma",
    role: "Freelance Copywriter",
    avatar: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=100&h=100&fit=crop",
    content: "Honestly, the community is the best part. I've found 3 collaborators for my projects just from the Discord channel. The vibe is purely about growth.",
    tags: ["#Community", "#Networking"]
  },
  {
    id: 6,
    name: "Amit Patel",
    role: "Data Analyst",
    avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=100&h=100&fit=crop",
    content: "Data storytelling module was a game changer. My dashboards finally make sense to the business stakeholders. Highly recommend for any data folks.",
    tags: ["#DataScience", "#Analytics"]
  }
];

export const SocialProofCarousel: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - 400 : scrollLeft + 400;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section className="w-full bg-slate-50 dark:bg-slate-900/50 py-20 border-y border-gray-100 dark:border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-3">
               <Heart className="w-5 h-5 text-red-500 fill-red-500" />
               <span className="text-xs font-bold tracking-[0.2em] text-growth-lime uppercase block">
                Wall of Love
               </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-growth-dark dark:text-white leading-tight">
              Stories from our <br className="hidden md:block"/> 26K+ Community
            </h2>
          </div>
          
          {/* Navigation Controls */}
          <div className="flex gap-3">
            <button 
              onClick={() => scroll('left')}
              className="w-12 h-12 rounded-full border border-gray-200 dark:border-white/10 flex items-center justify-center hover:bg-growth-dark dark:hover:bg-growth-lime hover:border-growth-dark dark:hover:border-growth-lime hover:text-white transition-all duration-300 group bg-white dark:bg-white/5 shadow-sm"
              aria-label="Scroll left"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600 dark:text-gray-300 group-hover:text-white" />
            </button>
            <button 
              onClick={() => scroll('right')}
              className="w-12 h-12 rounded-full border border-gray-200 dark:border-white/10 flex items-center justify-center hover:bg-growth-dark dark:hover:bg-growth-lime hover:border-growth-dark dark:hover:border-growth-lime hover:text-white transition-all duration-300 group bg-white dark:bg-white/5 shadow-sm"
              aria-label="Scroll right"
            >
              <ArrowRight className="w-5 h-5 text-gray-600 dark:text-gray-300 group-hover:text-white" />
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div 
          ref={scrollRef}
          className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory no-scrollbar"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {POSTS.map((post) => (
            <div 
              key={post.id}
              className="min-w-[320px] md:min-w-[380px] w-[320px] md:w-[380px] bg-white dark:bg-slate-800 border border-gray-200 dark:border-white/10 rounded-2xl p-6 flex flex-col snap-center group hover:shadow-xl hover:border-growth-lime/30 transition-all duration-300"
            >
              {/* Card Header */}
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img 
                      src={post.avatar} 
                      alt={post.name} 
                      className="w-12 h-12 rounded-full object-cover border-2 border-white dark:border-slate-700 shadow-sm"
                    />
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white dark:border-slate-800 rounded-full"></div>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white text-sm">{post.name}</h3>
                    <p className="text-[10px] md:text-xs text-gray-500 dark:text-gray-400 font-medium">{post.role}</p>
                  </div>
                </div>
                <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <Linkedin className="w-4 h-4 text-[#0077b5]" />
                </div>
              </div>

              {/* Card Body */}
              <div className="flex-1">
                <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed mb-4 italic">
                  "{post.content}"
                </p>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {post.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-bold text-growth-lime dark:text-blue-400 uppercase tracking-tight">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Interaction Footer */}
              <div className="flex items-center gap-4 pt-4 border-t border-gray-100 dark:border-white/5 text-gray-400 dark:text-gray-500">
                <div className="flex items-center gap-1.5 cursor-pointer hover:text-growth-lime dark:hover:text-growth-lime transition-colors">
                  <ThumbsUp className="w-4 h-4" />
                  <span className="text-xs font-bold">Helpful</span>
                </div>
                <div className="flex items-center gap-1.5 cursor-pointer hover:text-growth-lime dark:hover:text-growth-lime transition-colors">
                  <MessageSquare className="w-4 h-4" />
                  <span className="text-xs font-bold">Comment</span>
                </div>
                <div className="ml-auto text-[10px] font-medium opacity-60">
                  Just now
                </div>
              </div>
            </div>
          ))}
          
          {/* Spacer for right padding in scroll view */}
          <div className="min-w-[1px] w-[1px]"></div>
        </div>

        {/* Mobile Indicator */}
        <div className="flex justify-center mt-6 md:hidden">
          <div className="flex gap-1.5">
            {POSTS.map((_, idx) => (
              <div key={idx} className="w-1.5 h-1.5 rounded-full bg-gray-300 dark:bg-slate-700"></div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};