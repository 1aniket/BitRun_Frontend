import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, AuthContext } from "./context/AuthContext"; 
import { useContext } from "react"; 

// 👇 1. IMPORT YOUR PAGES
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Problems from "./pages/Problems";
import ProblemPage from "./pages/ProblemPage"; // <--- MAKE SURE THIS IS HERE

// (Keep your GuestRoute and ProtectedRoute helper components same as before...)
const GuestRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  if (loading) return null; 
  return user ? <Navigate to="/" /> : children;
};

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  if (loading) return null;
  return user ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          
          <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />
          <Route path="/register" element={<GuestRoute><Register /></GuestRoute>} />

          {/* List of all problems */}
          <Route 
            path="/problems" 
            element={
              <ProtectedRoute>
                <Problems /> 
              </ProtectedRoute>
            } 
          />

          {/* 👇 2. ADD THIS ROUTE FOR SINGLE PROBLEM 👇 */}
          <Route 
            path="/problems/:id" 
            element={
              <ProtectedRoute>
                <ProblemPage />
              </ProtectedRoute>
            } 
          />
          
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;