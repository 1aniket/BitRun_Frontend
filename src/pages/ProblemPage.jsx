import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import Editor from '@monaco-editor/react';
import { Play, CheckCircle, AlertTriangle, Terminal, Cpu, RotateCcw, Code2 } from 'lucide-react';
import Navbar from '../components/Navbar';

const ProblemPage = () => {
  const { id } = useParams();
  const [problem, setProblem] = useState(null);
  const [code, setCode] = useState("// Loading...");
  const [output, setOutput] = useState(null);
  const [loading, setLoading] = useState(true);
  const [running, setRunning] = useState(false);

  // 1. Fetch Problem Details
  useEffect(() => {
    const fetchProblem = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/problems/${id}`);
        setProblem(data);
        
        // Default Starter Code
        setCode(`// Write your JavaScript code for: ${data.title}\n\nfunction solution(input) {\n  // input is the test case data\n  // return your result\n  return input;\n}`);
      } catch (error) {
        console.error("Error fetching problem:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProblem();
  }, [id]);

  // 2. Handle Code Execution
  const handleRun = async () => {
    setRunning(true);
    setOutput(null);

    try {
      // 1. Get the Auth Token
      const token = localStorage.getItem('token'); 

      // 2. Post to the CORRECT route: /api/submission
      const { data } = await axios.post(
        'http://localhost:5000/api/submissions', 
        {
          code,         
          problemId: id ,
          language: "javascript"
        },
        {
          // 3. Send the Token in Headers
          headers: {
            Authorization: `Bearer ${token}` 
          }
        }
      );
      
      setOutput(data);

    } catch (error) {
      console.error("Run Error:", error); // Debug log
      const errorMsg = error.response?.data?.message || "Execution Failed";
      setOutput({ status: "Error", message: errorMsg });
    } finally {
      setRunning(false);
    }
  };
  // Loading / Error States
  if (loading) return <div className="min-h-screen bg-slate-950 flex items-center justify-center text-emerald-500 font-mono animate-pulse">INITIALIZING ENVIRONMENT...</div>;
  if (!problem) return <div className="min-h-screen bg-slate-950 flex items-center justify-center text-red-500 font-mono">ERR_MODULE_NOT_FOUND</div>;

  return (
    <div className="flex flex-col h-screen bg-slate-950 text-slate-300 font-sans">
      <Navbar />

      {/* Main Workspace (Offset for Navbar) */}
      <div className="flex flex-1 pt-16 overflow-hidden">
        
        {/* 👈 LEFT PANEL: PROBLEM DESCRIPTION (40% Width) */}
        <div className="w-[40%] bg-slate-950 border-r border-slate-800 flex flex-col">
          
          {/* Header Tab */}
          <div className="h-12 bg-slate-900 border-b border-slate-800 flex items-center px-4 gap-6 text-sm font-medium">
             <div className="flex items-center gap-2 text-white border-b-2 border-emerald-500 h-full">
               <Cpu className="w-4 h-4" />
               Description
             </div>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
             
             {/* Title & Difficulty Badge */}
             <div className="flex items-center gap-3 mb-4">
               <h1 className="text-2xl font-bold text-white">{problem.title}</h1>
               <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${
                  problem.difficulty === 'Easy' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                  problem.difficulty === 'Medium' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' :
                  'bg-red-500/10 text-red-400 border-red-500/20'
                }`}>
                  {problem.difficulty}
                </span>
             </div>

             {/* Description */}
             <div className="prose prose-invert prose-sm max-w-none text-slate-400 leading-relaxed mb-8">
               <p>{problem.description}</p>
             </div>

             {/* Test Cases */}
             <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">
               Test Cases
             </h3>
             
             <div className="space-y-4">
               {problem.testCases && problem.testCases.length > 0 ? (
                 problem.testCases.map((example, idx) => (
                   <div key={idx} className="bg-slate-900 rounded-lg p-4 border border-slate-800 font-mono text-xs">
                     <div className="mb-2">
                       <span className="text-slate-500 select-none mr-2">Input:</span>
                       {/* JSON.stringify ensures arrays/objects display correctly as text */}
                       <span className="text-emerald-400">{JSON.stringify(example.input)}</span>
                     </div>
                     <div>
                       <span className="text-slate-500 select-none mr-2">Output:</span>
                       <span className="text-yellow-400">{JSON.stringify(example.output)}</span>
                     </div>
                   </div>
                 ))
               ) : (
                 <div className="text-slate-600 italic">No examples available.</div>
               )}
             </div>

          </div>
        </div>

        {/* 👉 RIGHT PANEL: EDITOR & TERMINAL (60% Width) */}
        <div className="w-[60%] flex flex-col bg-[#1e1e1e]">
          
          {/* Toolbar */}
          <div className="h-12 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-4">
             <div className="flex items-center gap-3">
                <Code2 className="w-4 h-4 text-emerald-500" />
                <span className="text-xs font-mono text-slate-400">main.js</span>
             </div>

             <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-yellow-400 bg-yellow-400/10 px-2 py-1 rounded border border-yellow-400/20">
                  JavaScript (Node.js)
                </span>

                <button 
                  onClick={handleRun}
                  disabled={running}
                  className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-1.5 rounded text-xs font-bold transition-all disabled:opacity-50 hover:shadow-[0_0_15px_-3px_rgba(16,185,129,0.4)]"
                >
                  {running ? (
                    <span className="animate-pulse">Running...</span>
                  ) : (
                    <>
                      <Play className="w-3 h-3 fill-current" />
                      Run
                    </>
                  )}
                </button>
             </div>
          </div>

          {/* Monaco Editor */}
          <div className="flex-1 relative">
            <Editor
              height="100%"
              theme="vs-dark"
              language="javascript"
              value={code}
              onChange={(value) => setCode(value)}
              options={{
                minimap: { enabled: false },
                fontSize: 14,
                fontFamily: 'JetBrains Mono, monospace',
                padding: { top: 16 },
                scrollBeyondLastLine: false,
                automaticLayout: true,
              }}
            />
          </div>

          {/* Terminal / Console */}
          <div className="h-1/3 bg-slate-900 border-t border-slate-800 flex flex-col">
            <div className="h-8 bg-slate-950 border-b border-slate-800 px-4 flex items-center justify-between text-xs font-mono text-slate-500">
              <div className="flex items-center gap-2">
                <Terminal className="w-3 h-3" />
                <span>Console Output</span>
              </div>
              <button 
                onClick={() => setOutput(null)} 
                className="hover:text-white transition-colors"
              >
                Clear
              </button>
            </div>
            
            <div className="flex-1 p-4 font-mono text-sm overflow-y-auto">
              {!output ? (
                <div className="text-slate-600 italic opacity-50 pl-2 border-l-2 border-slate-800">
                  // Waiting for execution...<br/>
                  // Click 'Run' to compile.
                </div>
              ) : (
                <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                   {/* Status Badge */}
                   <div className={`flex items-center gap-2 font-bold mb-3 ${output.status === "Accepted" ? "text-emerald-400" : "text-red-400"}`}>
                      {output.status === "Accepted" ? <CheckCircle className="w-4 h-4"/> : <AlertTriangle className="w-4 h-4"/>}
                      {output.status}
                   </div>

                   {/* Output Box */}
                   <div className="text-slate-300 whitespace-pre-wrap bg-slate-950 p-4 rounded-lg border border-slate-800/50 shadow-inner">
                     {output.message}
                   </div>
                   
                   {/* Execution Time */}
                   {output.executionTime && (
                     <div className="text-slate-600 text-xs mt-2 text-right">
                       Execution Time: {output.executionTime}
                     </div>
                   )}
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProblemPage;