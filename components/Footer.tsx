import React, { useState, useEffect } from 'react';
import { Twitter, Linkedin, Instagram, Youtube, Send, Check, Lightbulb, Database, X, Trash2 } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [logoError, setLogoError] = useState(false);

  // --- DATABASE SIMULATION STATE ---
  const [showDatabase, setShowDatabase] = useState(false);
  const [subscribers, setSubscribers] = useState<string[]>([]);

  // Load "Database" on mount
  useEffect(() => {
    const stored = localStorage.getItem('newsletter_db');
    if (stored) {
      try {
        setSubscribers(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse database", e);
      }
    }
  }, []);

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubscribe = () => {
    if (!email) {
      setError('Email is required');
      return;
    }
    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }

    // Check for duplicates in our local "Database"
    if (subscribers.includes(email)) {
      setError('This email is already subscribed.');
      return;
    }
    
    // Simulate Saving to Database
    const newSubscribers = [...subscribers, email];
    setSubscribers(newSubscribers);
    localStorage.setItem('newsletter_db', JSON.stringify(newSubscribers));

    // Simulate API delay and Success
    setError('');
    setIsSubscribed(true);
    
    // Simulate Backend Notification Log
    console.log(`[SERVER MOCK]: New subscriber added: ${email}. Notification sent to admin@linkedinspire.com.`);
    
    // Reset form after delay
    setTimeout(() => {
      setIsSubscribed(false);
      setEmail('');
    }, 3000);
  };

  const clearDatabase = () => {
    if(window.confirm('Are you sure you want to clear the subscriber database? This cannot be undone.')) {
      setSubscribers([]);
      localStorage.removeItem('newsletter_db');
    }
  };

  return (
    <footer className="w-full bg-[#0f172a] text-slate-400 pt-20 pb-10 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          
          {/* Column 1: Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
               {!logoError ? (
                  <img 
                      src="/logo.jpg" 
                      alt="LinkedInspire Logo" 
                      className="h-10 w-auto object-contain"
                      onError={() => setLogoError(true)}
                  />
               ) : (
                  <div className="flex items-center gap-2">
                     <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center text-growth-yellow border border-white/10">
                        <Lightbulb className="w-5 h-5" />
                     </div>
                     <span className="text-xl font-bold text-white tracking-tight">LinkedInspire</span>
                  </div>
               )}
            </div>
            <p className="text-sm leading-relaxed mb-6">
              Empowering the next generation of leaders with real-world skills taught by top 1% practitioners.
            </p>
            <div className="flex gap-4">
               <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-growth-lime hover:text-white transition-all">
                 <Linkedin className="w-5 h-5" />
               </a>
               <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-growth-lime hover:text-white transition-all">
                 <Twitter className="w-5 h-5" />
               </a>
               <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-growth-lime hover:text-white transition-all">
                 <Instagram className="w-5 h-5" />
               </a>
               <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-growth-lime hover:text-white transition-all">
                 <Youtube className="w-5 h-5" />
               </a>
            </div>
          </div>

          {/* Column 2: Mentorship */}
          <div>
            <h4 className="text-white font-bold mb-6">Mentorships</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-growth-lime transition-colors">Product Management</a></li>
              <li><a href="#" className="hover:text-growth-lime transition-colors">Growth Marketing</a></li>
              <li><a href="#" className="hover:text-growth-lime transition-colors">UX Design</a></li>
              <li><a href="#" className="hover:text-growth-lime transition-colors">Data Science</a></li>
              <li><a href="#" className="hover:text-growth-lime transition-colors">Management Consulting</a></li>
            </ul>
          </div>

          {/* Column 3: Workshops */}
          <div>
            <h4 className="text-white font-bold mb-6">Workshops</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-growth-lime transition-colors">Generative AI</a></li>
              <li><a href="#" className="hover:text-growth-lime transition-colors">ChatGPT for Business</a></li>
              <li><a href="#" className="hover:text-growth-lime transition-colors">D2C Business</a></li>
              <li><a href="#" className="hover:text-growth-lime transition-colors">Performance Marketing</a></li>
              <li><a href="#" className="hover:text-growth-lime transition-colors">No-Code Development</a></li>
            </ul>
          </div>

          {/* Column 4: Company */}
          <div>
            <h4 className="text-white font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-growth-lime transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-growth-lime transition-colors">Careers</a> <span className="text-[10px] bg-growth-lime text-white px-1.5 py-0.5 rounded font-bold ml-2">Hiring</span></li>
              <li><a href="#" className="hover:text-growth-lime transition-colors">Become a Mentor</a></li>
              <li><a href="#" className="hover:text-growth-lime transition-colors">For Enterprise</a></li>
              <li><a href="#" className="hover:text-growth-lime transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Column 5: Newsletter */}
          <div className="lg:col-span-1">
             <h4 className="text-white font-bold mb-2">Best Kept Secrets</h4>
             <p className="text-xs text-slate-500 mb-4">Get the latest growth hacks and industry insights delivered to your inbox.</p>
             
             <div className="flex flex-col gap-3">
               {!isSubscribed ? (
                 <>
                   <div>
                     <input 
                       type="email" 
                       value={email}
                       onChange={(e) => {
                         setEmail(e.target.value);
                         if (error) setError('');
                       }}
                       onKeyDown={(e) => {
                         if (e.key === 'Enter') handleSubscribe();
                       }}
                       placeholder="Enter your email" 
                       className={`w-full bg-white/5 border ${error ? 'border-red-500' : 'border-white/10'} rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-growth-lime transition-colors placeholder-slate-600`}
                     />
                     {error && (
                       <p className="text-red-500 text-xs mt-1.5 ml-1">{error}</p>
                     )}
                   </div>
                   <button 
                     onClick={handleSubscribe}
                     className="w-full bg-growth-lime text-white font-bold rounded-lg px-4 py-3 text-sm hover:bg-blue-600 transition-colors flex items-center justify-center gap-2"
                   >
                     Subscribe
                     <Send className="w-4 h-4" />
                   </button>
                 </>
               ) : (
                 <div className="w-full bg-growth-lime/10 border border-growth-lime/20 rounded-lg px-4 py-6 text-center flex flex-col items-center animate-in fade-in duration-300">
                    <div className="w-10 h-10 bg-growth-lime rounded-full flex items-center justify-center mb-2 shadow-lg shadow-growth-lime/20">
                       <Check className="w-6 h-6 text-white" />
                    </div>
                    <p className="text-white text-sm font-bold">You're on the list!</p>
                    <p className="text-xs text-growth-lime mt-1">Simulated: Saved to Database.</p>
                 </div>
               )}
             </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>© 2024 LinkedInspire. All rights reserved.</p>
          <div className="flex items-center gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            
            {/* Admin DB Trigger for Demo */}
            <button 
              onClick={() => setShowDatabase(true)}
              className="flex items-center gap-1.5 text-slate-600 hover:text-growth-lime transition-colors"
            >
              <Database className="w-3 h-3" />
              <span>Admin DB</span>
            </button>
          </div>
        </div>

        {/* --- DATABASE MODAL (DEMO ONLY) --- */}
        {showDatabase && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-slate-900 border border-white/10 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">
              {/* Modal Header */}
              <div className="p-4 border-b border-white/10 flex justify-between items-center bg-slate-800/50">
                <h3 className="text-white font-bold flex items-center gap-2">
                  <Database className="w-4 h-4 text-growth-lime" />
                  Subscriber Database
                </h3>
                <button 
                  onClick={() => setShowDatabase(false)} 
                  className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-4 max-h-[300px] overflow-y-auto custom-scrollbar">
                {subscribers.length === 0 ? (
                  <div className="text-center py-8">
                    <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Database className="w-6 h-6 text-slate-600" />
                    </div>
                    <p className="text-slate-500 text-sm">Database is currently empty.</p>
                    <p className="text-slate-600 text-xs mt-1">Subscribe in the footer to add a record.</p>
                  </div>
                ) : (
                  <ul className="space-y-2">
                    {subscribers.map((sub, idx) => (
                      <li key={idx} className="flex items-center justify-between bg-white/5 px-3 py-2.5 rounded-lg border border-white/5 hover:border-white/10 transition-colors">
                        <span className="text-slate-300 text-sm">{sub}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] text-growth-lime bg-growth-lime/10 px-1.5 py-0.5 rounded font-medium border border-growth-lime/20">Active</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Modal Footer */}
              <div className="p-4 border-t border-white/10 bg-slate-800/50 flex justify-between items-center">
                <span className="text-xs text-slate-500 font-mono">
                  Records: {subscribers.length}
                </span>
                {subscribers.length > 0 && (
                  <button 
                    onClick={clearDatabase}
                    className="text-xs text-red-400 hover:text-red-300 hover:bg-red-400/10 px-3 py-1.5 rounded-md transition-colors flex items-center gap-1.5"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> 
                    Clear Database
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

      </div>
    </footer>
  );
};