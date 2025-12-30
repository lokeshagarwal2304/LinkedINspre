import React from 'react';
import { MapPin, Calendar, ArrowRight } from 'lucide-react';

interface EventCard {
  id: number;
  city: string;
  title: string;
  date: string;
  image: string;
}

const EVENTS: EventCard[] = [
  {
    id: 1,
    city: "Bengaluru",
    title: "The Growth Summit '24",
    date: "Oct 12 • 4:00 PM",
    image: "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=600&h=800&fit=crop&q=80"
  },
  {
    id: 2,
    city: "Mumbai",
    title: "Gen-AI Founders Meetup",
    date: "Nov 05 • 6:00 PM",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&h=800&fit=crop&q=80"
  },
  {
    id: 3,
    city: "Delhi NCR",
    title: "Product Leaders Mixer",
    date: "Nov 18 • 5:30 PM",
    image: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=600&h=800&fit=crop&q=80"
  }
];

export const CommunityEvents: React.FC = () => {
  return (
    <section className="w-full bg-growth-dark py-24 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
             <span className="text-growth-lime font-bold tracking-widest uppercase text-sm">Community</span>
             <h2 className="text-4xl md:text-5xl font-bold mt-3 leading-tight">
               Learn Online, <br />
               <span className="text-gray-400">Connect Offline.</span>
             </h2>
          </div>
          <button className="flex items-center gap-2 text-white hover:text-growth-lime transition-colors font-semibold group">
             View all upcoming events
             <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {EVENTS.map((event) => (
            <div key={event.id} className="group relative h-[450px] rounded-2xl overflow-hidden cursor-pointer">
              {/* Background Image */}
              <div className="absolute inset-0">
                <img 
                  src={event.image} 
                  alt={event.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
              </div>

              {/* Content Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-growth-lime text-growth-dark text-xs font-bold rounded-full mb-3 uppercase tracking-wide">
                  <MapPin className="w-3 h-3" />
                  {event.city}
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-2 leading-tight group-hover:text-growth-lime transition-colors">
                  {event.title}
                </h3>
                
                <div className="flex items-center gap-2 text-gray-300 text-sm font-medium">
                  <Calendar className="w-4 h-4" />
                  {event.date}
                </div>
              </div>

              {/* Hover Interaction Ring */}
              <div className="absolute inset-0 border-2 border-white/0 group-hover:border-growth-lime/50 rounded-2xl transition-colors duration-300 pointer-events-none"></div>
            </div>
          ))}
        </div>

        <div className="mt-16 p-8 rounded-2xl bg-white/5 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 backdrop-blur-sm">
           <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <img key={i} src={`https://picsum.photos/40/40?random=${i+10}`} alt="Member" className="w-10 h-10 rounded-full border-2 border-growth-dark" />
                  ))}
              </div>
              <div className="text-gray-300">
                <div className="font-bold text-white text-lg">Join 35,000+ Peers</div>
                <div className="text-sm">in our exclusive Discord community</div>
              </div>
           </div>
           <button className="px-6 py-3 bg-[#5865F2] hover:bg-[#4752C4] text-white font-bold rounded-lg transition-colors flex items-center gap-2">
             Join Discord
           </button>
        </div>

      </div>
    </section>
  );
};