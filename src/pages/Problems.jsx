import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Terminal, ArrowRight, Activity, Database, Cpu, Loader2 } from 'lucide-react';
import Navbar from '../components/Navbar';

const Problems = () => {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);

 useEffect(() => {
    const fetchProblems = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/problems');
        console.log("🔥 DEBUG: API Data Received:", data); // Check console for this!

        // SAFELY Extract the array:
        if (Array.isArray(data)) {
          setProblems(data);
        } else if (data && Array.isArray(data.data)) {
          setProblems(data.data); // Handle { success: true, data: [...] }
        } else if (data && Array.isArray(data.problems)) {
          setProblems(data.problems); // Handle { problems: [...] }
        } else {
          console.error("Unknown data format", data);
          setProblems([]); // Fallback to empty list so page doesn't crash
        }

      } catch (error) {
        console.error("Error fetching modules:", error);
        setProblems([]); // Fallback on error
      } finally {
        setLoading(false);
      }
    };
    fetchProblems();
  }, []);
  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-emerald-500/30">
      <Navbar />

      <div className="pt-28 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
                <Database className="w-5 h-5 text-emerald-400" />
              </div>
              <h4 className="text-emerald-400 font-mono text-sm tracking-wider uppercase">System Modules</h4>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
              Challenge Repository
            </h1>
          </div>

          {/* Stats / Decoration */}
          <div className="flex gap-4 text-slate-400 font-mono text-xs">
            <div className="flex items-center gap-2 bg-slate-900 px-3 py-1.5 rounded border border-slate-800">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              SERVER: ONLINE
            </div>
            <div className="flex items-center gap-2 bg-slate-900 px-3 py-1.5 rounded border border-slate-800">
              <Activity className="w-3 h-3" />
              PING: 24ms
            </div>
          </div>
        </div>

        {/* Loading State */}
        {loading ? (
           <div className="flex flex-col items-center justify-center h-64 gap-4 text-slate-500">
             <Loader2 className="w-10 h-10 animate-spin text-emerald-500" />
             <p className="font-mono text-sm animate-pulse">SCANNING DATABASE...</p>
           </div>
        ) : (
          /* Problems Grid */
          <div className="grid gap-4">
            {problems.map((problem, index) => (
              <div 
                key={problem._id}
                className="group relative bg-slate-900/50 backdrop-blur-sm border border-slate-800 hover:border-emerald-500/50 rounded-xl p-5 transition-all duration-300 hover:shadow-[0_0_20px_-5px_rgba(16,185,129,0.1)] hover:-translate-y-1"
              >
                {/* Hover Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/0 via-emerald-500/5 to-emerald-500/0 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl pointer-events-none" />

                <div className="flex items-center justify-between relative z-10">
                  <div className="flex items-start gap-4">
                    {/* Index Number */}
                    <span className="font-mono text-slate-600 text-lg pt-0.5">
                      {(index + 1).toString().padStart(2, '0')}
                    </span>
                    
                    <div>
                      <h3 className="text-xl font-bold text-slate-100 group-hover:text-emerald-400 transition-colors">
                        {problem.title}
                      </h3>
                      
                      {/* Difficulty Badge */}
                      <div className="flex items-center gap-3 mt-2">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${
                          problem.difficulty === 'Easy' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                          problem.difficulty === 'Medium' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' :
                          'bg-red-500/10 text-red-400 border-red-500/20'
                        }`}>
                          {problem.difficulty}
                        </span>
                        <span className="text-slate-500 text-xs flex items-center gap-1">
                          <Cpu className="w-3 h-3" />
                          Algorithm
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Action Button */}
                  <Link 
                    to={`/problems/${problem._id}`} 
                    className="flex items-center gap-2 bg-slate-800 hover:bg-emerald-500 text-slate-300 hover:text-slate-950 px-4 py-2 rounded-lg font-medium text-sm transition-all group-hover:shadow-lg group-hover:shadow-emerald-500/20"
                  >
                    <Terminal className="w-4 h-4" />
                    <span>Initialize</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State (Just in case) */}
        {!loading && problems.length === 0 && (
          <div className="text-center py-20 border border-dashed border-slate-800 rounded-xl bg-slate-900/30">
            <h3 className="text-slate-400 font-mono mb-2">NO MODULES FOUND</h3>
            <p className="text-slate-500 text-sm">The repository is currently offline.</p>
          </div>
        )}

      </div>
    </div>
  );
};

export default Problems;