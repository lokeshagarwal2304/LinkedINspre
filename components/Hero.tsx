import React, { useState, useEffect } from 'react';
import { 
  ArrowDown, 
  CheckCircle2, 
  Briefcase, 
  TrendingUp, 
  PenTool, 
  Database, 
  Megaphone, 
  Code2,
  Cpu,
  Globe,
  Wifi
} from 'lucide-react';

const ROLES = [
  { id: 1, label: "Product Manager", icon: Briefcase, color: "text-blue-400" },
  { id: 2, label: "Growth Hacker", icon: TrendingUp, color: "text-green-400" },
  { id: 3, label: "UX Designer", icon: PenTool, color: "text-pink-400" },
  { id: 4, label: "Data Scientist", icon: Database, color: "text-purple-400" },
  { id: 5, label: "Digital Marketer", icon: Megaphone, color: "text-orange-400" },
  { id: 6, label: "Tech Lead", icon: Code2, color: "text-cyan-400" },
];

export const Hero: React.FC = () => {
  const [activeRoleIndex, setActiveRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Calculate rotation for orbital items
  const anglePerItem = 360 / ROLES.length;
  const wheelRotation = activeRoleIndex * -anglePerItem;

  return (
    <section className="relative w-full px-4 md:px-6 pt-28 pb-10">
      <div className="w-full max-w-[95%] xl:max-w-7xl mx-auto bg-growth-dark rounded-[2rem] overflow-hidden shadow-2xl relative min-h-[480px] flex items-center border border-white/5">
        
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none"></div>
        
        {/* Radial Gradient Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(59,130,246,0.1)_0%,rgba(15,23,42,0.6)_100%)] pointer-events-none"></div>

        <div className="relative z-10 w-full px-6 md:px-12 lg:px-16 py-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column: Typography */}
          <div className="flex flex-col space-y-6 max-w-2xl relative z-20">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 w-fit backdrop-blur-sm shadow-inner shadow-white/5">
               <span className="w-2 h-2 rounded-full bg-growth-lime animate-pulse"></span>
               <span className="text-xs font-semibold text-growth-lime uppercase tracking-wider">New Batches Starting Soon</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-5xl font-bold text-white leading-[1.1] tracking-tight">
              Join the Next Generation of <br className="hidden lg:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-growth-lime to-emerald-400">Top 1% Professionals</span>
            </h1>

            <p className="text-lg text-slate-300 leading-relaxed font-light max-w-lg">
              LinkedInspire is your learning hub for Product, Growth, Design, Business, Tech, and Data—powered by insights from top industry professionals.
            </p>

            <div className="flex flex-col sm:flex-row gap-5 pt-2">
              <button className="group relative inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-growth-lime hover:bg-blue-600 text-white text-base font-bold rounded-full transition-all duration-200 transform hover:scale-105 shadow-[0_0_30px_rgba(59,130,246,0.4)]">
                Explore Programs
                <ArrowDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
              </button>
              
              <div className="flex items-center gap-4 px-2">
                 <div className="flex -space-x-4">
                    {[1,2,3].map((i) => (
                      <img key={i} src={`https://picsum.photos/40/40?random=${i}`} alt="Student" className="w-10 h-10 rounded-full border-[3px] border-growth-dark" />
                    ))}
                 </div>
                 <div className="flex flex-col">
                    <span className="font-bold text-white text-lg leading-none">100k+</span>
                    <span className="text-xs text-gray-400">learners</span>
                 </div>
              </div>
            </div>

            <div className="pt-6 flex flex-wrap gap-x-8 gap-y-4 text-sm text-slate-300 font-medium">
               <div className="flex items-center gap-2">
                 <div className="p-1 rounded-full bg-growth-lime/20 text-growth-lime">
                   <CheckCircle2 className="w-4 h-4" />
                 </div>
                 <span>Live Mentorship</span>
               </div>
               <div className="flex items-center gap-2">
                 <div className="p-1 rounded-full bg-growth-lime/20 text-growth-lime">
                   <CheckCircle2 className="w-4 h-4" />
                 </div>
                 <span>Hands-on Projects</span>
               </div>
               <div className="flex items-center gap-2">
                 <div className="p-1 rounded-full bg-growth-lime/20 text-growth-lime">
                   <CheckCircle2 className="w-4 h-4" />
                 </div>
                 <span>Career Support</span>
               </div>
            </div>
          </div>

          {/* Right Column: Laptop with Holographic Projection */}
          <div className="relative h-[480px] w-full flex flex-col items-center justify-end overflow-visible hidden md:flex perspective-[2000px]">
             
             {/* --- THE HOLOGRAM SYSTEM (Rotates Above Laptop) --- */}
             <div className="relative w-full h-[320px] flex items-center justify-center mb-[-30px] z-20">
                
                {/* Holographic Beam Cone */}
                <div 
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[250px] h-[350px] bg-gradient-to-t from-growth-lime/20 via-blue-500/5 to-transparent blur-2xl pointer-events-none"
                  style={{ clipPath: 'polygon(20% 100%, 80% 100%, 100% 0, 0 0)' }}
                ></div>

                {/* The Rotating Ring of Icons */}
                <div 
                   className="relative w-[280px] h-[280px] rounded-full border border-white/5 transition-transform duration-1000 ease-[cubic-bezier(0.2,0.8,0.2,1)] preserve-3d"
                   style={{ 
                     transform: `rotateX(10deg) rotate(${wheelRotation}deg)`,
                     transformStyle: 'preserve-3d' 
                   }}
                >
                   {ROLES.map((role, index) => {
                      const rotation = index * anglePerItem;
                      const isActive = index === activeRoleIndex;
                      
                      return (
                         <div
                           key={role.id}
                           className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 origin-bottom h-[50%]"
                           style={{ 
                              transform: `rotate(${rotation}deg)`,
                              transformOrigin: 'bottom center'
                           }}
                         >
                            {/* The Floating Icon Card */}
                            <div 
                              className={`
                                relative -top-6 flex items-center justify-center transition-all duration-700
                                ${isActive ? 'scale-125 z-50 brightness-125' : 'scale-75 opacity-30 grayscale z-10'}
                              `}
                              style={{ 
                                transform: `rotate(${-rotation - wheelRotation}deg)` 
                              }}
                            >
                               <div 
                                 className={`
                                   w-14 h-14 rounded-xl flex items-center justify-center text-2xl shadow-lg backdrop-blur-md
                                   ${isActive 
                                     ? 'bg-white/10 border border-white/40 text-white shadow-[0_0_25px_rgba(59,130,246,0.6)]' 
                                     : 'bg-black/20 border border-white/5 text-slate-400'
                                   }
                                 `}
                               >
                                 <role.icon className={isActive ? "w-7 h-7" : "w-5 h-5"} />
                               </div>
                            </div>
                         </div>
                      );
                   })}
                </div>

                {/* Central Floating Active Label (The "Projection" Focus) */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 flex flex-col items-center">
                   <div className="text-[10px] font-bold text-growth-lime tracking-[0.3em] uppercase mb-2 animate-pulse">Target Role</div>
                   <div 
                      key={activeRoleIndex} // Key forces re-render for animation
                      className="text-2xl font-bold text-white tracking-tight animate-in slide-in-from-bottom-4 fade-in duration-500 text-center whitespace-nowrap"
                      style={{ textShadow: '0 0 20px rgba(59,130,246,0.8)' }}
                   >
                      {ROLES[activeRoleIndex].label}
                   </div>
                   <div className="w-10 h-1 bg-gradient-to-r from-transparent via-growth-lime to-transparent mt-2 rounded-full"></div>
                </div>

             </div>

             {/* --- THE LAPTOP VISUAL --- */}
             <div className="relative z-30 transform hover:scale-[1.02] transition-transform duration-500">
                
                {/* Laptop Screen (Top) */}
                <div className="relative mx-auto w-[300px] h-[190px] bg-[#1a1b26] rounded-t-2xl border-x-4 border-t-4 border-[#2c2e3a] shadow-2xl overflow-hidden">
                   
                   {/* Reflection/Gloss */}
                   <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none z-20"></div>
                   
                   {/* Screen Content */}
                   <div className="w-full h-full bg-[#0f172a] relative overflow-hidden flex flex-col">
                      {/* Fake Browser Header */}
                      <div className="h-5 bg-[#1e293b] flex items-center px-3 gap-1.5 border-b border-white/5">
                         <div className="w-1.5 h-1.5 rounded-full bg-red-500"></div>
                         <div className="w-1.5 h-1.5 rounded-full bg-yellow-500"></div>
                         <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                         <div className="ml-2 w-full max-w-[120px] h-2.5 bg-white/5 rounded-full"></div>
                      </div>
                      
                      {/* Dashboard Content */}
                      <div className="p-3 flex-1 grid grid-cols-12 gap-2 opacity-80">
                         {/* Sidebar */}
                         <div className="col-span-3 flex flex-col gap-1.5">
                            <div className="h-1.5 w-10 bg-slate-700 rounded-full"></div>
                            <div className="h-1.5 w-14 bg-slate-700 rounded-full"></div>
                            <div className="h-1.5 w-8 bg-slate-700 rounded-full"></div>
                         </div>
                         {/* Main Chart Area */}
                         <div className="col-span-9 bg-slate-800/50 rounded-lg p-2 relative overflow-hidden">
                            <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-growth-lime/20 to-transparent"></div>
                            <svg className="w-full h-full overflow-visible" preserveAspectRatio="none">
                               <path 
                                 d="M0 40 Q 20 30, 40 35 T 80 20 T 120 30 T 160 10 T 200 25" 
                                 fill="none" 
                                 stroke="#3b82f6" 
                                 strokeWidth="2"
                                 className="animate-[pulse_3s_ease-in-out_infinite]"
                               />
                            </svg>
                            {/* Dynamic Text on Screen matching active role */}
                            <div className="absolute top-2 left-2 text-[8px] text-white font-mono">
                               Analyzing: <span className="text-growth-lime">{ROLES[activeRoleIndex].label}</span>...
                            </div>
                         </div>
                         {/* Bottom cards */}
                         <div className="col-span-6 h-10 bg-slate-800/50 rounded-lg"></div>
                         <div className="col-span-6 h-10 bg-slate-800/50 rounded-lg"></div>
                      </div>

                      {/* Code Typing Animation (Decorative) */}
                      <div className="absolute bottom-1.5 right-2 font-mono text-[7px] text-green-500 opacity-50">
                         {">"} initiatating_sequence...
                      </div>
                   </div>
                </div>

                {/* Laptop Base (Bottom) */}
                <div className="relative mx-auto w-[370px] h-[14px] bg-[#d1d5db] rounded-b-xl shadow-[0_25px_60px_-12px_rgba(0,0,0,0.5)] flex justify-center">
                   {/* Thumb opening notch */}
                   <div className="w-14 h-1 bg-[#9ca3af] rounded-b-md"></div>
                </div>
                
                {/* Keyboard area illusion */}
                <div className="absolute top-[190px] left-1/2 -translate-x-1/2 w-[300px] h-2 bg-[#9ca3af] z-[-1]"></div>
             </div>

          </div>

        </div>
      </div>
    </section>
  );
};