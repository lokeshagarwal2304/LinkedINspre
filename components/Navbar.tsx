import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Lightbulb, Sun, Moon, ArrowRight, ChevronDown, Calendar, Clock, Users, Tv, MonitorPlay, User as UserIcon, LogOut, BookOpen } from 'lucide-react';
import { useTheme, useAuth } from './Providers';
import { AuthModal } from './AuthModal';

// --- Mega Menu Data ---
const MENTORSHIP_PROGRAMS = [
  { 
    title: "Digital Marketing", 
    mentors: "Mentors from Dunzo, Amazon", 
    duration: "24 Weeks", 
    mode: "Live + Recorded", 
    image: "https://images.unsplash.com/photo-1557838923-2985c318be48?auto=format&fit=crop&w=150&q=80" 
  },
  { 
    title: "Performance Marketing", 
    mentors: "Mentors from Google, Amazon", 
    duration: "12 Weeks", 
    mode: "Live And Recorded", 
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=150&q=80" 
  },
  { 
    title: "UI UX Design", 
    mentors: "Mentors from Microsoft, Blinkit", 
    duration: "16 Weeks", 
    mode: "Live And Recorded", 
    image: "https://images.unsplash.com/photo-1586717791821-3f44a5638d48?auto=format&fit=crop&w=150&q=80" 
  }
];

const WORKSHOPS = [
  { 
    title: "Generative AI Marketing Mastermind", 
    mentors: "Multiple mentors from Uber, Growthschool...", 
    duration: "2 Days", 
    time: "10 AM IST", 
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=150&q=80" 
  },
  { 
    title: "Generative AI Business Mastermind", 
    mentors: "Multiple mentors from Uber, Growthschool...", 
    duration: "3 Days", 
    time: "10 AM IST", 
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=150&q=80" 
  }
];

export const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLearnOpen, setIsLearnOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { user, login, logout } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) setIsLearnOpen(false);
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) setIsProfileOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="flex justify-center w-full" ref={menuRef}>
      <nav 
        className={`
          fixed top-6 z-50 
          transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]
          ${isMobileMenuOpen 
            ? 'w-[92%] max-w-6xl rounded-[2rem] bg-white dark:bg-slate-900 shadow-2xl ring-1 ring-black/5 dark:ring-white/10' 
            : `w-[92%] max-w-6xl rounded-full ${scrolled || isLearnOpen ? 'bg-white/95 dark:bg-slate-900/95 shadow-xl ring-1 ring-black/5 dark:ring-white/10 scale-[1.02]' : 'bg-white/80 dark:bg-slate-900/70 border border-white/20 dark:border-white/10 shadow-lg'} backdrop-blur-xl`
          }
        `}
      >
        <div className="px-6 md:px-8 h-[76px] flex justify-between items-center relative">
          
          {/* LEFT: Brand */}
          <div className="flex-shrink-0 flex items-center gap-3 cursor-pointer group">
            {!logoError ? (
              <img 
                src="/logo.jpg" 
                alt="LinkedInspire Logo" 
                className="h-12 w-auto object-contain"
                onError={() => setLogoError(true)}
              />
            ) : (
              <div className="flex items-center gap-3">
                 <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-2.5 rounded-2xl shadow-lg border border-white/10 transform group-hover:scale-110 transition-transform duration-300">
                    <Lightbulb className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                 </div>
                 <div className="flex flex-col justify-center">
                    <span className="font-extrabold text-2xl tracking-tight text-slate-900 dark:text-white leading-none">
                      Linked<span className="text-growth-lime">INspire</span>
                    </span>
                 </div>
              </div>
            )}
          </div>

          {/* RIGHT: Navigation & Actions */}
          <div className="hidden md:flex items-center gap-6">
             <div className="flex items-center gap-1 bg-gray-50/50 dark:bg-white/5 px-2 py-1.5 rounded-full border border-gray-100 dark:border-white/5">
                <button 
                  onClick={() => setIsLearnOpen(!isLearnOpen)}
                  className={`relative px-4 py-2 text-sm font-semibold transition-colors flex items-center gap-1.5 rounded-full ${isLearnOpen ? 'bg-white dark:bg-white/10 text-growth-lime shadow-sm' : 'text-slate-600 dark:text-slate-300 hover:text-growth-dark dark:hover:text-white'}`}
                >
                  Learn
                  <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isLearnOpen ? 'rotate-180' : ''}`} />
                </button>
                <a href="#" className="relative px-4 py-2 text-sm font-semibold text-slate-600 dark:text-slate-300 transition-colors hover:text-growth-dark dark:hover:text-white">About</a>
             </div>

             <div className="w-px h-8 bg-gray-200 dark:bg-white/10"></div>

             <div className="flex items-center gap-3">
                <button 
                  onClick={toggleTheme}
                  className="w-11 h-11 rounded-full flex items-center justify-center text-slate-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/10 transition-all border border-transparent hover:border-gray-200 dark:hover:border-white/10"
                >
                  {theme === 'dark' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5 text-amber-500" />}
                </button>

                {!user ? (
                  <>
                    <button 
                      onClick={() => setIsAuthOpen(true)}
                      className="px-5 py-2.5 text-sm font-bold text-slate-700 dark:text-white hover:text-growth-lime transition-colors"
                    >
                      Login
                    </button>
                    <button 
                      onClick={() => setIsAuthOpen(true)}
                      className="px-7 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-bold rounded-full hover:bg-growth-lime dark:hover:bg-growth-lime hover:text-white dark:hover:text-white transition-all shadow-lg"
                    >
                      Sign Up
                    </button>
                  </>
                ) : (
                  <div className="relative" ref={profileRef}>
                    <button 
                      onClick={() => setIsProfileOpen(!isProfileOpen)}
                      className="flex items-center gap-3 bg-gray-100 dark:bg-white/10 rounded-full pl-2 pr-4 py-1.5 border border-transparent hover:border-growth-lime/30 transition-all group"
                    >
                      <div className="w-8 h-8 rounded-full bg-growth-lime text-white flex items-center justify-center font-black text-xs uppercase shadow-inner">
                        {user.name.charAt(0)}
                      </div>
                      <div className="text-left hidden lg:block">
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-none mb-1">Hi, {user.name.split(' ')[0]}!</p>
                        <ChevronDown className={`w-3 h-3 text-gray-500 transition-transform ${isProfileOpen ? 'rotate-180' : ''}`} />
                      </div>
                    </button>

                    {/* Profile Dropdown */}
                    <div className={`absolute top-full right-0 mt-3 w-56 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-gray-100 dark:border-white/10 overflow-hidden transition-all duration-300 origin-top-right ${isProfileOpen ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible'}`}>
                       <div className="p-4 border-b border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-white/5">
                         <p className="text-xs font-bold text-growth-dark dark:text-white truncate">{user.email}</p>
                         <p className="text-[10px] text-gray-500 mt-1">Student ID: {user.id}</p>
                       </div>
                       <div className="p-2">
                         <button className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/5 rounded-xl transition-colors group">
                           <BookOpen className="w-4 h-4 group-hover:text-growth-lime" />
                           My Workshops
                         </button>
                         <button 
                           onClick={logout}
                           className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-colors group"
                         >
                           <LogOut className="w-4 h-4" />
                           Log Out
                         </button>
                       </div>
                    </div>
                  </div>
                )}
             </div>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="md:hidden flex items-center gap-4">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-3 rounded-full bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white hover:bg-slate-200 transition-colors">
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Desktop Mega Menu */}
        <div className={`hidden md:block absolute top-[calc(100%+12px)] left-0 w-full bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-gray-100 dark:border-white/10 overflow-hidden transition-all duration-300 origin-top ${isLearnOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-4 invisible pointer-events-none'}`}>
          <div className="flex flex-row h-[500px]">
             <div className="w-1/2 p-8 border-r border-gray-100 dark:border-white/5 bg-gray-50/50 dark:bg-white/5">
                <h3 className="text-xl font-bold text-growth-dark dark:text-white mb-6">Mentorship Programs</h3>
                <div className="space-y-4 overflow-y-auto h-[400px] pr-2 custom-scrollbar">
                   {MENTORSHIP_PROGRAMS.map((program, idx) => (
                      <div key={idx} className="flex gap-4 p-3 rounded-xl hover:bg-white dark:hover:bg-white/5 hover:shadow-md transition-all cursor-pointer group border border-transparent hover:border-gray-100 dark:hover:border-white/10">
                         <img src={program.image} alt={program.title} className="w-16 h-16 rounded-lg object-cover flex-shrink-0" />
                         <div className="flex flex-col justify-center">
                            <h4 className="font-bold text-gray-900 dark:text-white group-hover:text-growth-lime text-sm transition-colors">{program.title}</h4>
                            <p className="text-[10px] text-gray-500 dark:text-gray-400">{program.mentors}</p>
                         </div>
                      </div>
                   ))}
                </div>
             </div>
             <div className="w-1/2 p-8">
                <h3 className="text-xl font-bold text-growth-dark dark:text-white mb-6">Live Workshops</h3>
                <div className="space-y-4">
                   {WORKSHOPS.map((workshop, idx) => (
                      <div key={idx} className="flex gap-4 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-white/5 hover:shadow-md transition-all cursor-pointer group">
                         <img src={workshop.image} alt={workshop.title} className="w-12 h-12 rounded-lg object-cover" />
                         <div className="flex flex-col justify-center">
                            <h4 className="font-bold text-gray-900 dark:text-white text-sm group-hover:text-growth-lime">{workshop.title}</h4>
                            <p className="text-[10px] text-gray-500">{workshop.duration}</p>
                         </div>
                      </div>
                   ))}
                </div>
             </div>
          </div>
        </div>
      </nav>

      {/* Backend Connected Auth Modal */}
      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
        onSuccess={(userData) => login(userData)} 
      />
    </div>
  );
}