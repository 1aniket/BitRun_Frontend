import { Link } from 'react-router-dom';
import { Terminal } from 'lucide-react';
import { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  
  // LOGO ANIMATION STATE
  const TARGET_TEXT = "BitRun_";
  const [displayText, setDisplayText] = useState("0110101"); 
  
  const animateLogo = () => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(prev => 
        prev.split("").map((letter, index) => {
            if (index < iteration) return TARGET_TEXT[index];
            return Math.random() > 0.5 ? "0" : "1";
          }).join("")
      );
      if (iteration >= TARGET_TEXT.length) clearInterval(interval);
      iteration += 1 / 3; 
    }, 30);
    return () => clearInterval(interval);
  };

  useEffect(() => {
    const timer = setTimeout(() => animateLogo, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <nav className="bg-slate-900/80 backdrop-blur-md border-b border-slate-800 fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          <Link 
            to="/" 
            onMouseEnter={animateLogo} 
            className="flex items-center gap-2 text-emerald-400 font-mono text-xl font-bold tracking-tighter hover:text-emerald-300 transition-colors cursor-pointer select-none"
          >
            <Terminal className="w-6 h-6" />
            <span>{displayText}</span>
          </Link>

          <div className="flex items-center gap-6">
            
            {/* 👇 ONLY SHOW "PROBLEMS" IF USER IS LOGGED IN 👇 */}
            {user && (
              <Link to="/problems" className="text-slate-300 hover:text-white font-medium text-sm transition-colors">
                Problems
              </Link>
            )}
            
            {user ? (
              <div className="flex items-center gap-4">
                <span className="text-slate-400 text-sm font-mono">
                   {user.username}
                </span>
                <button 
                  onClick={logout}
                  className="bg-red-500/10 text-red-400 hover:bg-red-500/20 px-4 py-2 rounded-lg text-sm font-medium transition-all"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link to="/login" className="text-slate-300 hover:text-white font-medium text-sm px-3 py-2 transition-colors">
                  Log In
                </Link>
                <Link 
                  to="/register" 
                  className="bg-emerald-500 hover:bg-emerald-600 text-slate-900 px-4 py-2 rounded-lg text-sm font-bold transition-all shadow-lg shadow-emerald-500/20"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;