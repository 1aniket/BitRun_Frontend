import { Link } from 'react-router-dom';
import { Code, Cpu, Globe, ArrowRight, Zap, Terminal } from 'lucide-react';
import Navbar from '../components/Navbar';
import { useContext } from 'react'; // 1. Import useContext
import { AuthContext } from '../context/AuthContext'; // 2. Import Context

const Home = () => {
  const { user } = useContext(AuthContext); // 3. Get user status

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-emerald-500/30">
      <Navbar />

      <div className="relative pt-32 pb-20 sm:pt-40 sm:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-emerald-500 opacity-20 blur-[100px]"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-medium mb-6 border border-emerald-500/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            v1.0 is live
          </div>

          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight mb-8">
            Master the Art of <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
              Algorithms
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg text-slate-400 mb-10 leading-relaxed">
            A high-performance coding platform for developers. 
            Solve problems, run code in <span className="text-emerald-400 font-mono">Real-Time</span>, and compete with the best.
          </p>

          <div className="flex justify-center gap-4">
            {/* 👇 DYNAMIC BUTTONS BASED ON LOGIN STATUS 👇 */}
            {user ? (
              <Link 
                to="/problems" 
                className="group flex items-center gap-2 bg-emerald-500 text-slate-950 px-8 py-3.5 rounded-xl font-bold hover:bg-emerald-400 transition-all shadow-[0_0_20px_-5px_rgba(16,185,129,0.3)]"
              >
                <Terminal className="w-5 h-5" />
                Go to Problem Set
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            ) : (
              <>
                <Link 
                  to="/problems" 
                  className="group flex items-center gap-2 bg-white text-slate-900 px-8 py-3.5 rounded-xl font-bold hover:bg-emerald-50 transition-all shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)]"
                >
                  Start Coding
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link 
                  to="/register" 
                  className="px-8 py-3.5 rounded-xl font-bold bg-slate-800 text-white border border-slate-700 hover:bg-slate-700 transition-all"
                >
                  Create Account
                </Link>
              </>
            )}
          </div>

          {/* ... (Keep the rest of the file the same) ... */}
          <div className="mt-20 mx-auto max-w-4xl bg-slate-900 rounded-xl border border-slate-800 shadow-2xl overflow-hidden text-left">
            {/* ... (Terminal Code Visual) ... */}
            <div className="flex items-center gap-2 px-4 py-3 bg-slate-800/50 border-b border-slate-800">
               <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
               <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
               <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
            </div>
             <div className="p-6 font-mono text-sm sm:text-base overflow-x-auto">
               <div className="flex">
                 <span className="text-slate-500 select-none w-8 text-right mr-4">1</span>
                 <span className="text-purple-400">const</span> <span className="text-blue-400 ml-2">solveProblem</span> <span className="text-slate-300">=</span> <span className="text-yellow-300">()</span> <span className="text-purple-400">=&gt;</span> <span className="text-yellow-300">{`{`}</span>
               </div>
               <div className="flex">
                 <span className="text-slate-500 select-none w-8 text-right mr-4">2</span>
                 <span className="ml-8 text-slate-300">console.</span><span className="text-blue-300">log</span><span className="text-yellow-300">(</span><span className="text-emerald-400">"Hello, Developer!"</span><span className="text-yellow-300">);</span>
               </div>
               <div className="flex">
                 <span className="text-slate-500 select-none w-8 text-right mr-4">3</span>
                 <span className="ml-8 text-slate-400">// Your journey starts here...</span>
               </div>
               <div className="flex">
                 <span className="text-slate-500 select-none w-8 text-right mr-4">4</span>
                 <span className="text-yellow-300">{'}'}</span>
               </div>
             </div>
          </div>
        </div>
      </div>

       {/* Features Grid (Keep this the same) */}
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard 
            icon={<Zap className="w-6 h-6 text-yellow-400" />}
            title="Lightning Fast Judge"
            desc="Code runs in milliseconds on our high-performance cloud infrastructure."
          />
          <FeatureCard 
            icon={<Globe className="w-6 h-6 text-blue-400" />}
            title="Multi-Language Support"
            desc="JavaScript, Python, C++, and Java. We speak your language."
          />
          <FeatureCard 
            icon={<Cpu className="w-6 h-6 text-emerald-400" />}
            title="Secure Execution"
            desc="Sandboxed environment ensures your code runs safely and securely."
          />
        </div>
      </div>
    </div>
  );
};

// Keep Helper Component
const FeatureCard = ({ icon, title, desc }) => (
  <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors">
    <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center mb-4">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-2 text-slate-100">{title}</h3>
    <p className="text-slate-400 leading-relaxed">{desc}</p>
  </div>
);

export default Home;