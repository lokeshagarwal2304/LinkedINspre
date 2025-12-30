import React from 'react';
import { Linkedin, ThumbsUp, MessageSquare } from 'lucide-react';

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

export const SocialWall: React.FC = () => {
  return (
    <section className="w-full bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
            Hear it from them
          </span>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold text-growth-dark">
            Ambitious People <span className="text-red-500">❤️</span> LinkedInspire
          </h2>
        </div>

        {/* Masonry Layout using CSS Columns */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {POSTS.map((post) => (
            <div 
              key={post.id}
              className="break-inside-avoid bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              {/* Card Header */}
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <img 
                    src={post.avatar} 
                    alt={post.name} 
                    className="w-12 h-12 rounded-full object-cover border border-gray-100"
                  />
                  <div>
                    <h3 className="font-bold text-gray-900 text-sm">{post.name}</h3>
                    <p className="text-xs text-gray-500">{post.role}</p>
                  </div>
                </div>
                <Linkedin className="w-5 h-5 text-[#0077b5]" />
              </div>

              {/* Card Body */}
              <p className="text-gray-700 text-sm leading-relaxed mb-4">
                {post.content}
              </p>
              
              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {post.tags.map(tag => (
                  <span key={tag} className="text-xs text-blue-600 font-medium">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Fake Interaction Footer */}
              <div className="flex items-center gap-4 pt-4 border-t border-gray-100 text-gray-400">
                <div className="flex items-center gap-1.5 cursor-pointer hover:text-blue-600 transition-colors">
                  <ThumbsUp className="w-4 h-4" />
                  <span className="text-xs font-medium">Like</span>
                </div>
                <div className="flex items-center gap-1.5 cursor-pointer hover:text-blue-600 transition-colors">
                  <MessageSquare className="w-4 h-4" />
                  <span className="text-xs font-medium">Comment</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* CTA */}
        <div className="mt-16 text-center">
          <button className="px-8 py-3 bg-white text-growth-dark border border-gray-300 font-semibold rounded-lg hover:bg-gray-50 hover:border-growth-dark transition-all">
            Load more stories
          </button>
        </div>

      </div>
    </section>
  );
};