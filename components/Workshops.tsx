import React, { useState } from 'react';
import { Clock, Linkedin, Zap, BarChart, PenTool, Box, Check, Loader2 } from 'lucide-react';
import { useAuth } from './Providers';
import { api } from '../services/api';
import { AuthModal } from './AuthModal';

interface Mentor {
  name: string;
  role: string;
  avatar: string;
}

interface Workshop {
  id: number;
  title: string;
  duration: string;
  price: string;
  mentor: Mentor;
  visualStyle: 'orange-arrow' | 'blue-ripple' | 'purple-diamond' | 'minimal-purple' | 'linkedin' | 'pink-hourglass';
  headerImage: string;
}

const WORKSHOPS: Workshop[] = [
  {
    id: 1,
    title: "Generative AI Marketing Mastermind",
    duration: "2 Days",
    price: "₹ 499",
    mentor: {
      name: "Multiple mentors",
      role: "from Samur, Uber & more",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop"
    },
    visualStyle: 'orange-arrow',
    headerImage: "https://images.unsplash.com/photo-1557838923-2985c318be48?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    title: "Generative AI Business Mastermind: Build. Scale. Lead.",
    duration: "3 Days",
    price: "₹ 499",
    mentor: {
      name: "Multiple mentors",
      role: "from LinkedInspire, Uber",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop"
    },
    visualStyle: 'blue-ripple',
    headerImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    title: "Unlock ChatGPT: From Prompts to Productivity",
    duration: "3 Hours",
    price: "₹ 499",
    mentor: {
      name: "Vaibhav Sisinty",
      role: "Founder LinkedInspire",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
    },
    visualStyle: 'purple-diamond',
    headerImage: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    title: "Leverage AI & ChatGPT as a Consultant",
    duration: "3 Hours",
    price: "₹ 499",
    mentor: {
      name: "Multiple mentors",
      role: "from School and BCG",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop"
    },
    visualStyle: 'minimal-purple',
    headerImage: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=600&q=80"
  }
];

const CardHeader = ({ style, image }: { style: Workshop['visualStyle'], image: string }) => {
  const BgImage = () => (
    <div 
      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-110"
      style={{ backgroundImage: `url(${image})` }}
    ></div>
  );

  switch (style) {
    case 'orange-arrow':
      return (
        <div className="h-full w-full relative p-6 flex items-center justify-center overflow-hidden">
          <BgImage />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#FFF5EB]/95 to-[#F4A261]/80 mix-blend-multiply"></div>
          <div className="relative z-20 flex flex-col items-center">
            <div className="w-16 h-16 bg-gradient-to-tr from-[#F4A261] to-[#E76F51] rounded-2xl flex items-center justify-center shadow-lg transform rotate-3 hover:rotate-6 transition-transform">
               <Zap className="text-white w-8 h-8" />
            </div>
          </div>
        </div>
      );
    case 'blue-ripple':
      return (
        <div className="h-full w-full relative overflow-hidden">
          <BgImage />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50/90 to-blue-200/80"></div>
          <div className="relative z-20 top-6 left-6">
             <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-blue-600 shadow-md">
               <BarChart className="w-6 h-6" />
             </div>
          </div>
        </div>
      );
    case 'purple-diamond':
      return (
        <div className="h-full w-full relative flex items-center justify-center overflow-hidden">
           <BgImage />
           <div className="absolute inset-0 bg-purple-900/40 backdrop-blur-[1px]"></div>
           <div className="relative z-20 w-20 h-20 bg-white/90 backdrop-blur-md transform rotate-45 shadow-2xl flex items-center justify-center border border-purple-200">
              <div className="transform -rotate-45">
                 <Box className="w-8 h-8 text-purple-700" />
              </div>
           </div>
        </div>
      );
    case 'minimal-purple':
      return (
         <div className="h-full w-full relative p-6 overflow-hidden">
            <BgImage />
            <div className="absolute inset-0 bg-white/90"></div>
            <div className="relative z-20">
               <span className="bg-purple-600 text-white px-3 py-1 rounded-md text-xs font-bold shadow-sm">AI Series</span>
               <div className="mt-4 w-14 h-14 bg-white border border-purple-100 rounded-xl flex items-center justify-center shadow-lg">
                  <PenTool className="text-purple-600 w-7 h-7" />
               </div>
            </div>
         </div>
      );
    default:
      return <div className="bg-gray-100 h-full w-full"></div>;
  }
};

export const Workshops: React.FC = () => {
  const { user, login } = useAuth();
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [loadingWorkshopId, setLoadingWorkshopId] = useState<number | null>(null);

  const handleEnroll = async (workshopId: number) => {
    if (!user) {
      setIsAuthOpen(true);
      return;
    }

    setLoadingWorkshopId(workshopId);
    try {
      const updatedUser = await api.enrollInWorkshop(workshopId);
      login(updatedUser);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingWorkshopId(null);
    }
  };

  return (
    <section className="w-full bg-white dark:bg-slate-900 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-8">
          <h2 className="text-2xl font-bold text-growth-dark dark:text-white">Live Workshops</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WORKSHOPS.map((workshop) => {
            const isEnrolled = user?.enrolledWorkshops.includes(workshop.id);
            const isLoading = loadingWorkshopId === workshop.id;

            return (
              <div 
                key={workshop.id}
                className="group flex flex-col bg-white dark:bg-slate-800 border border-gray-200 dark:border-white/10 hover:border-growth-lime rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 h-[460px]"
              >
                <div className="h-[40%] w-full relative overflow-hidden">
                  <CardHeader style={workshop.visualStyle} image={workshop.headerImage} />
                </div>

                <div className="flex flex-col flex-grow p-5">
                  <h3 className="font-bold text-lg text-growth-dark dark:text-white leading-tight mb-2 line-clamp-2">
                    {workshop.title}
                  </h3>
                  
                  <div className="flex items-center gap-1.5 text-gray-500 text-[10px] font-bold uppercase mb-auto">
                    <Clock className="w-3 h-3" />
                    {workshop.duration}
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="text-xl font-black text-growth-dark dark:text-white">
                      {workshop.price}
                    </div>
                    
                    <button 
                      onClick={() => !isEnrolled && handleEnroll(workshop.id)}
                      disabled={isEnrolled || isLoading}
                      className={`
                        px-5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2
                        ${isEnrolled 
                          ? 'bg-green-100 text-green-600 dark:bg-green-500/20 dark:text-green-400 cursor-default' 
                          : 'bg-growth-dark dark:bg-growth-lime text-white hover:scale-105 active:scale-95 shadow-md'}
                      `}
                    >
                      {isLoading ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : isEnrolled ? (
                        <>
                          <Check className="w-4 h-4" />
                          Joined
                        </>
                      ) : (
                        'Reserve Spot'
                      )}
                    </button>
                  </div>

                  <div className="h-[1px] w-full bg-gray-100 dark:bg-white/5 my-4"></div>

                  <div className="flex items-center gap-3">
                     <img 
                       src={workshop.mentor.avatar} 
                       alt={workshop.mentor.name} 
                       className="w-10 h-10 rounded-full object-cover border border-gray-100 dark:border-slate-700"
                     />
                     <div className="flex flex-col">
                        <span className="text-xs font-bold text-growth-dark dark:text-white">
                          {workshop.mentor.name}
                        </span>
                        <span className="text-[10px] text-gray-400">
                          {workshop.mentor.role}
                        </span>
                     </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
        onSuccess={(userData) => login(userData)} 
      />
    </section>
  );
};