
import React, { useState } from 'react';
import { UserRole } from './types';
import Navbar from './components/Navbar';
import PoliceDashboard from './components/PoliceDashboard';
import VictimView from './components/VictimView';
import AdminDashboard from './components/AdminDashboard';
import Login from './components/Login';
import Chatbot from './components/Chatbot';
import { Shield, Scale, Clock, Database, Smartphone, Lock, Search, TrendingUp, Fingerprint, FileText, ArrowRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const CHART_DATA = [
  { name: 'Jan', crime: 45, solved: 32 },
  { name: 'Feb', crime: 52, solved: 40 },
  { name: 'Mar', crime: 48, solved: 38 },
  { name: 'Apr', crime: 61, solved: 45 },
  { name: 'May', crime: 55, solved: 49 },
];

const LandingPage: React.FC<{ onPoliceLoginClick: () => void; onTrackClick: () => void }> = ({ onPoliceLoginClick, onTrackClick }) => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-[#001a35] text-white py-32 md:py-48 overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
           <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-500 rounded-full blur-[200px] -mr-96 -mt-96"></div>
           <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-indigo-500 rounded-full blur-[200px] -ml-96 -mb-96"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col items-center text-center">
            <div className="inline-flex items-center px-5 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 mb-10 font-black text-[10px] uppercase tracking-[0.2em]">
              <Shield className="h-4 w-4 mr-2" />
              Official Digital Policing Framework
            </div>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 leading-[0.9]">
              Smart FIR & <br />
              <span className="text-blue-500">Case Tracking</span>
            </h1>
            <p className="text-lg md:text-2xl text-slate-400 max-w-3xl mb-16 leading-relaxed font-medium">
              A secure platform for police-led FIR registration with AI assistance and transparent, read-only status tracking for complainants.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-6 w-full max-w-2xl">
              <button 
                onClick={onPoliceLoginClick}
                className="group w-full px-10 py-6 bg-blue-600 rounded-[32px] font-black text-sm uppercase tracking-widest hover:bg-blue-700 transition-all shadow-2xl shadow-blue-500/20 flex items-center justify-center active:scale-95"
              >
                <Fingerprint className="h-6 w-6 mr-3 group-hover:rotate-12 transition-transform" />
                Officer Authentication
              </button>
              <button 
                onClick={onTrackClick}
                className="w-full px-10 py-6 bg-white/5 border border-white/10 rounded-[32px] font-black text-sm uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center backdrop-blur-md active:scale-95"
              >
                <Search className="h-6 w-6 mr-3" />
                Track FIR Status
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Narrative Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid md:grid-cols-2 gap-24 items-center">
              <div>
                 <h2 className="text-4xl font-black text-slate-900 tracking-tight mb-8">Modernizing the Legal Gateway</h2>
                 <p className="text-xl text-slate-600 mb-12 leading-relaxed">By aligning with legal reality, our system ensures only authorized officers file FIRs, maintaining strict data integrity while providing victims a window into the investigation progress.</p>
                 
                 <div className="space-y-8">
                    <div className="flex gap-6">
                       <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-3xl flex items-center justify-center flex-shrink-0 shadow-sm">
                          <FileText className="h-8 w-8" />
                       </div>
                       <div>
                          <h4 className="text-lg font-black text-slate-900">Official Registration Flow</h4>
                          <p className="text-slate-500 mt-1 font-medium">Complaints are professionally recorded and verified by officers before transitioning into immutable FIR records.</p>
                       </div>
                    </div>
                    <div className="flex gap-6">
                       <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-3xl flex items-center justify-center flex-shrink-0 shadow-sm">
                          <Smartphone className="h-8 w-8" />
                       </div>
                       <div>
                          <h4 className="text-lg font-black text-slate-900">Secure Tracking ID</h4>
                          <p className="text-slate-500 mt-1 font-medium">Instant generation of 10-digit IDs for complainants to monitor milestones without physical visits.</p>
                       </div>
                    </div>
                 </div>
              </div>
              <div className="bg-slate-50 p-12 rounded-[60px] border border-slate-100 relative shadow-2xl shadow-slate-200/50">
                 <div className="flex items-center justify-between mb-10">
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center">
                      <TrendingUp className="h-4 w-4 mr-2 text-blue-600" />
                      Digital Resolution Metrics
                    </h3>
                    <span className="text-[10px] font-black bg-blue-100 text-blue-600 px-3 py-1 rounded-full uppercase">Real-time</span>
                 </div>
                 <div className="h-80 w-full">
                   <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={CHART_DATA}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 11, fontWeight: 'bold'}} />
                        <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 11, fontWeight: 'bold'}} />
                        <Tooltip cursor={{fill: '#f1f5f9'}} contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.1)' }} />
                        <Bar dataKey="crime" fill="#002D62" radius={[12, 12, 0, 0]} barSize={32} />
                        <Bar dataKey="solved" fill="#3b82f6" radius={[12, 12, 0, 0]} barSize={32} />
                      </BarChart>
                   </ResponsiveContainer>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col items-center">
            <div className="flex items-center mb-10">
              <Shield className="h-10 w-10 text-blue-600 mr-4" />
              <span className="text-3xl font-black text-slate-900 tracking-tighter uppercase">Smart FIR Portal</span>
            </div>
            <p className="text-slate-300 text-[10px] font-bold uppercase tracking-widest">© 2024 National Police Technology Board. Govt of India.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

const App: React.FC = () => {
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [showLogin, setShowLogin] = useState(false);
  const [isTracking, setIsTracking] = useState(false);

  const handleLogout = () => {
    setUserRole(null);
    setShowLogin(false);
    setIsTracking(false);
  };

  const handleNavigateHome = () => {
    if (!userRole) {
      setIsTracking(false);
      setShowLogin(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/30">
      <Navbar 
        userRole={userRole} 
        onLogout={handleLogout} 
        onNavigate={handleNavigateHome}
      />
      
      <main className="flex-grow">
        {/* State 1: Public Landing Page */}
        {!userRole && !showLogin && !isTracking && (
          <LandingPage 
            onPoliceLoginClick={() => setShowLogin(true)} 
            onTrackClick={() => setIsTracking(true)} 
          />
        )}

        {/* State 2: Login Screen for Officers */}
        {!userRole && showLogin && (
          <Login 
            onLogin={(role) => {
              setUserRole(role);
              setShowLogin(false);
            }} 
            onCancel={() => setShowLogin(false)}
          />
        )}

        {/* State 3: Public Victim Tracking (No Login Required) */}
        {!userRole && isTracking && (
          <VictimView />
        )}

        {/* State 4: Authenticated Officer Dashboard */}
        {userRole === 'POLICE' && <PoliceDashboard />}
        {userRole === 'ADMIN' && <AdminDashboard />}
      </main>

      <Chatbot role={userRole || (isTracking ? 'VICTIM' : null)} />
    </div>
  );
};

export default App;
