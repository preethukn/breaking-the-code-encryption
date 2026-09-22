import React, { useState } from 'react';
import { 
  Shield, 
  Key, 
  Zap, 
  Lock, 
  Unlock, 
  BarChart3, 
  FileText, 
  BrainCircuit, 
  Hash, 
  Activity, 
  ChevronRight,
  Menu,
  X,
  History,
  FileDown
} from 'lucide-react';
import { useAuth } from './hooks/useAuth';
import { AuthProvider } from './hooks/useAuth';
import Dashboard from './components/Dashboard';
import ClassicalLab from './components/ClassicalLab';
import ModernLab from './components/ModernLab';
import AttackerLab from './components/AttackerLab';
import AISecurity from './components/AISecurity';
import FileSecurity from './components/FileSecurity';
import HashingModule from './components/HashingModule';
import Reports from './components/Reports';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';

type Module = 'dashboard' | 'classical' | 'modern' | 'attacker' | 'ai' | 'file' | 'hashing' | 'reports';

function AppContent() {
  const { user, profile, loading, login, logout } = useAuth();
  const [activeModule, setActiveModule] = useState<Module>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-[#050505] text-white">
        <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        >
            <Shield className="w-12 h-12 text-[#00f0ff] shadow-[0_0_20px_rgba(0,240,255,0.3)]" />
        </motion.div>
        <p className="mt-8 font-mono text-[10px] tracking-[0.3em] opacity-30">INITIALIZING CRYPTOGRAPHIC ENGINE...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#050505] p-6 text-white overflow-hidden relative selection:bg-[#00f0ff] selection:text-black">
        <div className="absolute inset-0 z-0">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,#00f0ff_0%,transparent_70%)] opacity-5 blur-[120px]"></div>
        </div>
        
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="z-10 text-center max-w-2xl px-12 py-16 bg-[#0a0a0a] border border-[#1a1a1a] rounded-[2rem] shadow-2xl"
        >
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full border border-[#00f0ff]/20 bg-[#00f0ff]/5 mb-10 shadow-[0_0_40px_rgba(0,240,255,0.1)]">
                <Shield className="w-10 h-10 text-[#00f0ff]" />
            </div>
            <h1 className="text-6xl font-serif italic font-bold tracking-tight mb-4 text-[#f0f0f0]">
                Breaking <br/>the Code
            </h1>
            <p className="text-[10px] uppercase tracking-[0.4em] text-[#555] mb-12">
                Cryptographic Research Laboratory
            </p>
            <p className="text-sm text-[#777] mb-12 font-sans leading-relaxed tracking-wide italic">
                Implementation of Classical and Modern Encryption Attacks. 
                Enter the sandbox to begin simulations.
            </p>
            <button 
                onClick={login}
                className="group relative px-12 py-4 bg-[#00f0ff] text-black font-black uppercase tracking-[0.2em] text-[10px] transition-all hover:bg-white hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(0,240,255,0.2)] rounded"
            >
                Initialize Access Vector
            </button>
        </motion.div>
      </div>
    );
  }

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3, num: '01' },
    { id: 'classical', label: 'Classical Lab', icon: Key, num: '02' },
    { id: 'modern', label: 'Modern Modules', icon: Lock, num: '03' },
    { id: 'attacker', label: 'Attack Simulations', icon: Zap, num: '04' },
    { id: 'ai', label: 'AI Vulnerability', icon: BrainCircuit, num: '05' },
    { id: 'file', label: 'File Security', icon: FileText, num: '06' },
    { id: 'hashing', label: 'Hashing Module', icon: Hash, num: '07' },
    { id: 'reports', label: 'Intelligence Exporter', icon: FileDown, num: '08' },
  ];

  return (
    <div className="flex h-screen bg-[#050505] text-[#d1d1d1] font-sans selection:bg-[#00f0ff] selection:text-black overflow-hidden">
      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? '280px' : '80px' }}
        className="h-full bg-[#0a0a0a] border-r border-[#1a1a1a] flex flex-col relative z-30 shadow-2xl transition-all"
      >
        <div className="p-8 flex flex-col items-start gap-1">
            <h1 className="text-[#f0f0f0] font-serif italic text-2xl leading-tight">Breaking <br/>the Code</h1>
            <p className="text-[9px] uppercase tracking-[0.3em] text-[#555] mt-2">CR_LAB_S01</p>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 space-y-1 py-4 custom-scrollbar">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveModule(item.id as Module)}
              className={cn(
                "w-full flex items-center gap-4 px-4 py-3 rounded transition-all group relative text-left",
                activeModule === item.id 
                  ? "bg-[#111] text-[#00f0ff] border-l-2 border-[#00f0ff] shadow-[0_0_20px_rgba(0,240,255,0.05)]" 
                  : "text-[#555] hover:text-[#bbb] hover:bg-white/5"
              )}
            >
              <span className="text-[9px] font-mono opacity-40 group-hover:opacity-100">{item.num}</span>
              <item.icon className={cn("w-4 h-4 flex-shrink-0 transition-transform group-hover:scale-110", activeModule === item.id ? "text-[#00f0ff]" : "opacity-50")} />
              {isSidebarOpen && <span className="font-medium text-xs tracking-tight uppercase">{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-[#1a1a1a]">
          <div className="flex items-center gap-4 py-3">
            <div className="w-10 h-10 rounded-full bg-[#111] border border-[#1a1a1a] flex items-center justify-center shrink-0 shadow-inner">
                <span className="text-[10px] text-[#00f0ff] font-bold">{(user.displayName?.split(' ')[0][0] || 'U')}{(user.displayName?.split(' ')[1]?.[0] || '')}</span>
            </div>
            {isSidebarOpen && (
              <div className="flex-1 min-w-0">
                <p className="text-white text-xs font-bold truncate tracking-tight">{user.displayName || 'Unidentified'}</p>
                <p className="text-[9px] text-[#555] uppercase tracking-widest truncate">{profile?.role || 'Intern_Admin'}</p>
              </div>
            )}
          </div>
          <button 
            onClick={logout}
            className="w-full mt-4 flex items-center gap-3 text-[#333] hover:text-red-500/80 transition-all group"
          >
            <Activity className="w-4 h-4 group-hover:rotate-12 transition-transform" />
            {isSidebarOpen && <span className="text-[10px] font-bold uppercase tracking-widest">Terminate</span>}
          </button>
        </div>

        <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="absolute -right-3 top-20 bg-[#0a0a0a] border border-[#1a1a1a] text-[#555] w-6 h-6 rounded-full flex items-center justify-center hover:text-[#00f0ff] transition-all z-40"
        >
            {isSidebarOpen ? <X className="w-2 h-2" /> : <Menu className="w-2 h-2" />}
        </button>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden bg-gradient-to-br from-[#050505] via-[#0a0a0a] to-[#050505] relative">
        <header className="h-16 border-b border-[#1a1a1a] bg-[#0a0a0a]/50 backdrop-blur-md flex items-center justify-between px-8 z-20">
            <div className="flex items-center space-x-12">
                <div className="flex flex-col text-left">
                  <span className="text-[9px] uppercase tracking-[0.2em] text-[#555]">System Status</span>
                  <span className="text-xs text-[#00f0ff] font-mono neon-text uppercase">Secure_V.2.4</span>
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[9px] uppercase tracking-[0.2em] text-[#555]">Relational Context</span>
                  <span className="text-xs text-white font-mono uppercase tracking-tight">{navItems.find(i => i.id === activeModule)?.label}</span>
                </div>
            </div>
            <div className="flex items-center gap-6">
                <div className="flex items-center gap-3">
                     <div className="w-2 h-2 rounded-full bg-[#00f0ff] animate-pulse shadow-[0_0_10px_#00f0ff]"></div>
                     <span className="text-[9px] font-mono tracking-[0.2em] text-[#555] uppercase">Live Channel</span>
                </div>
                <button 
                  onClick={() => setActiveModule('reports')}
                  className="px-4 py-1.5 border border-[#1a1a1a] rounded text-[10px] tracking-widest text-[#555] hover:border-[#00f0ff] hover:text-[#00f0ff] hover:bg-[#00f0ff]/5 transition-all uppercase whitespace-nowrap"
                >
                  Generate Intel
                </button>
            </div>
        </header>

        <section className="flex-1 overflow-y-auto p-10 custom-scrollbar relative">
            <AnimatePresence mode="wait">
                <motion.div
                    key={activeModule}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="max-w-7xl mx-auto relative z-10"
                >
                    {activeModule === 'dashboard' && <Dashboard />}
                    {activeModule === 'classical' && <ClassicalLab />}
                    {activeModule === 'modern' && <ModernLab />}
                    {activeModule === 'attacker' && <AttackerLab />}
                    {activeModule === 'ai' && <AISecurity />}
                    {activeModule === 'file' && <FileSecurity />}
                    {activeModule === 'hashing' && <HashingModule />}
                    {activeModule === 'reports' && <Reports />}
                </motion.div>
            </AnimatePresence>
        </section>

        <footer className="h-10 border-t border-[#1a1a1a] bg-[#0a0a0a] flex items-center px-8 justify-between text-[8px] text-[#333] tracking-[0.3em] uppercase">
          <div className="flex items-center gap-6">
            <span>Session: XF-9092-ALPHA</span>
            <span>Key: RSA-4096_GCM</span>
          </div>
          <div className="flex items-center gap-6">
            <span>&copy; 2024 CR_LAB_INTERNSHIP</span>
            <span className="text-[#00f0ff]/30">Security Clearance L4</span>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
