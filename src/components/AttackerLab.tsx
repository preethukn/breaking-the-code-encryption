import React, { useState, useEffect } from 'react';
import { 
    Zap, 
    Terminal, 
    Play, 
    RefreshCw, 
    Activity, 
    ShieldAlert, 
    Search, 
    Grid,
    Timer,
    CheckCircle2,
    XCircle,
    User,
    Ghost,
    Database
} from 'lucide-react';
import { caesar, frequencyAnalysis } from '../lib/crypto/classical';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export default function AttackerLab() {
    const [attackType, setAttackType] = useState<'brute' | 'freq' | 'mitm' | 'rsa' | 'dict'>('brute');
    const [ciphertext, setCiphertext] = useState('Wklv lv d whvw phvvdjh.'); // "This is a test message." shift 3
    const [isAttacking, setIsAttacking] = useState(false);
    const [progress, setProgress] = useState(0);
    const [results, setResults] = useState<any[]>([]);
    const [timer, setTimer] = useState(0);
    const [bestGuess, setBestGuess] = useState<any>(null);

    const startAttack = () => {
        setIsAttacking(true);
        setProgress(0);
        setResults([]);
        setTimer(0);
        setBestGuess(null);

        const startTime = Date.now();
        const interval = setInterval(() => {
            setTimer(Date.now() - startTime);
        }, 10);

        if (attackType === 'brute') {
            const bruteResults = caesar.bruteForce(ciphertext);
            let current = 0;
            const step = () => {
                if (current < bruteResults.length) {
                    setResults(prev => [...prev, bruteResults[current]]);
                    setProgress(((current + 1) / bruteResults.length) * 100);
                    current++;
                    setTimeout(step, 100);
                } else {
                    setIsAttacking(false);
                    clearInterval(interval);
                    // Simple heuristic: most readable string (naive count of ' ')
                    const sorted = [...bruteResults].sort((a,b) => (b.text.split(' ').length) - (a.text.split(' ').length));
                    setBestGuess(sorted[0]);
                }
            };
            step();
        } else if (attackType === 'freq') {
            const freq = frequencyAnalysis(ciphertext);
            setResults(freq);
            setProgress(100);
            setIsAttacking(false);
            clearInterval(interval);
        } else {
            // Simulated delay for more complex attacks
            setTimeout(() => {
                setProgress(100);
                setIsAttacking(false);
                clearInterval(interval);
                if (attackType === 'rsa') setBestGuess({ status: 'FACTORIZED', p: 61, q: 53, result: 'SUCCESS' });
            }, 2000);
        }
    };

    return (
        <div className="space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
                 <div className="lg:col-span-1 space-y-3">
                    <h3 className="text-[9px] font-bold tracking-[0.2em] text-[#555] opacity-60 mb-6 flex items-center gap-3 uppercase">
                        <Zap className="w-4 h-4" /> Attack Vectors
                    </h3>
                    {(['brute', 'freq', 'mitm', 'rsa', 'dict'] as const).map((type) => (
                        <button
                            key={type}
                            onClick={() => { setAttackType(type); setResults([]); setBestGuess(null); }}
                            className={cn(
                                "w-full text-left p-5 rounded-lg transition-all border group relative overflow-hidden",
                                attackType === type 
                                    ? "bg-[#111] text-rose-500 border-rose-500/30 shadow-[0_0_15px_rgba(239,68,68,0.05)]" 
                                    : "bg-[#050505] text-[#555] border-[#1a1a1a] hover:border-rose-500/20 hover:text-[#bbb]"
                            )}
                        >
                            <div className="flex items-center gap-4">
                                <div className={cn("transition-colors", attackType === type ? "text-rose-500" : "text-[#555]")}>
                                    {type === 'brute' && <Terminal className="w-5 h-5" />}
                                    {type === 'freq' && <Search className="w-5 h-5" />}
                                    {type === 'mitm' && <Ghost className="w-5 h-5" />}
                                    {type === 'rsa' && <Grid className="w-5 h-5" />}
                                    {type === 'dict' && <Database className="w-5 h-5" />}
                                </div>
                                <span className="font-bold uppercase tracking-widest text-[9px]">
                                    {type === 'brute' ? 'Brute Force' : 
                                     type === 'freq' ? 'Freq Analysis' : 
                                     type === 'mitm' ? 'MITM Simulation' : 
                                     type === 'rsa' ? 'RSA Factorization' : 'Dictionary Attack'}
                                </span>
                            </div>
                            {attackType === type && (
                                <div className="absolute top-0 right-0 p-1">
                                    <div className="w-1 h-1 bg-rose-500 rounded-full animate-pulse shadow-[0_0_5px_#ef4444]"></div>
                                </div>
                            )}
                        </button>
                    ))}
                 </div>

                 <div className="lg:col-span-3 flex flex-col gap-10">
                    <div className="bg-[#0e0e0e] p-10 border border-[#1a1a1a] rounded-xl shadow-sm relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-10 opacity-[0.02] pointer-events-none">
                            <ShieldAlert className="w-48 h-48" />
                        </div>
                        <div className="flex justify-between items-center mb-10">
                             <h3 className="text-xl font-serif italic text-[#f0f0f0] flex items-center gap-4 relative z-10">
                                <ShieldAlert className="w-6 h-6 text-rose-500" />
                                adversary_engine_v3
                             </h3>
                             <div className="flex items-center gap-6 relative z-10">
                                <div className="flex flex-col items-end">
                                    <span className="text-[9px] font-mono tracking-widest text-[#555] uppercase">Compute Duration</span>
                                    <span className="text-sm font-mono font-bold text-[#f0f0f0]">{(timer/1000).toFixed(3)}s</span>
                                </div>
                             </div>
                        </div>

                        <div className="space-y-8 relative z-10">
                            <div className="space-y-3">
                                <label className="text-[9px] font-bold text-[#555] uppercase tracking-widest">Target Payload (Ciphertext)</label>
                                <div className="relative">
                                    <textarea 
                                        value={ciphertext}
                                        onChange={(e) => setCiphertext(e.target.value)}
                                        className="w-full h-40 bg-[#050505] border border-[#1a1a1a] rounded-xl p-8 text-sm font-mono focus:outline-none focus:border-rose-500/30 transition-all text-[#bbb] custom-scrollbar"
                                    />
                                    {isAttacking && (
                                        <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px] flex items-center justify-center rounded-xl">
                                            <div className="flex flex-col items-center">
                                                <RefreshCw className="w-10 h-10 text-rose-500 animate-spin mb-4" />
                                                <span className="text-[10px] font-bold text-rose-500 uppercase tracking-[0.3em] animate-pulse neon-text">Decryption_In_Progress</span>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <button 
                                onClick={startAttack}
                                disabled={!ciphertext || isAttacking}
                                className="w-full py-5 bg-rose-600 text-white font-black uppercase tracking-[0.3em] text-[10px] hover:bg-rose-500 active:scale-[0.99] transition-all shadow-xl shadow-rose-900/10 flex items-center justify-center gap-4 rounded"
                            >
                                <Play className="w-4 h-4 fill-current" /> Deploy Attack Vector
                            </button>

                            {isAttacking && (
                                <div className="space-y-4">
                                    <div className="flex justify-between text-[9px] font-bold tracking-[0.2em] text-[#555] uppercase">
                                        <span>Entropy Exhaustion</span>
                                        <span className="text-rose-500">{Math.round(progress)}%</span>
                                    </div>
                                    <div className="h-1 bg-[#1a1a1a] rounded-full overflow-hidden">
                                        <motion.div 
                                            className="h-full bg-rose-500 shadow-[0_0_10px_#ef4444]"
                                            initial={{ width: 0 }}
                                            animate={{ width: `${progress}%` }}
                                        />
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        {/* Results Log */}
                        <div className="bg-[#0a0a0a] border border-[#1a1a1a] p-8 rounded-xl text-white min-h-[350px] relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none">
                                <Terminal className="w-32 h-32" />
                            </div>
                            <h4 className="text-xl font-serif italic text-[#f0f0f0] mb-10 flex items-center gap-4">
                                <Terminal className="w-5 h-5 text-rose-500" /> Real-time Intel Feed
                            </h4>
                            <div className="space-y-2 max-h-[240px] overflow-y-auto pr-4 custom-scrollbar relative z-10 transition-all">
                                {attackType === 'freq' ? (
                                    <div className="h-[200px] w-full">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <BarChart data={results}>
                                                <XAxis dataKey="char" axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: '#333', fontWeight: 800 }} />
                                                <Tooltip 
                                                    cursor={{ fill: 'rgba(239, 68, 68, 0.05)' }}
                                                    contentStyle={{ backgroundColor: '#050505', border: '1px solid #1a1a1a', borderRadius: '4px', fontSize: '10px', color: '#f0f0f0' }}
                                                />
                                                <Bar dataKey="frequency" fill="#ef4444" radius={[1, 1, 0, 0]} fillOpacity={0.6} />
                                            </BarChart>
                                        </ResponsiveContainer>
                                    </div>
                                ) : (
                                    results.map((res, i) => (
                                        <div key={i} className="flex items-center gap-4 py-3 border-b border-[#1a1a1a] last:border-0 hover:bg-rose-500/5 px-4 rounded transition-colors group">
                                            <span className="text-[9px] font-mono text-[#444] tracking-tight shrink-0 uppercase">Key_0{res.shift}</span>
                                            <span className="text-xs font-mono truncate text-[#bbb] group-hover:text-rose-400">{res.text}</span>
                                            <CheckCircle2 className="w-3 h-3 text-emerald-500 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </div>
                                    ))
                                )}
                                {results.length === 0 && !isAttacking && (
                                    <div className="flex flex-col items-center justify-center py-16 opacity-20">
                                        <Database className="w-10 h-10 mb-4 text-[#333]" />
                                        <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#555]">Awaiting Data Stream</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Best Guess/Recovery */}
                        <div className="bg-[#0e0e0e] p-8 border border-[#1a1a1a] rounded-xl flex flex-col relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none">
                                <Activity className="w-32 h-32" />
                            </div>
                            <h4 className="text-xl font-serif italic text-[#f0f0f0] mb-10 flex items-center gap-4 relative z-10">
                                <Activity className="w-5 h-5 text-rose-500" /> Decryption Outcome
                            </h4>
                            <div className="flex-1 flex flex-col justify-center relative z-10">
                                {bestGuess ? (
                                    <motion.div 
                                        initial={{ opacity: 0, scale: 0.98 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="space-y-8"
                                    >
                                        <div className="p-8 bg-[#050505] border border-rose-500/20 rounded-xl relative overflow-hidden">
                                            <div className="absolute top-0 right-0 p-4 opacity-5">
                                                <CheckCircle2 className="w-24 h-24 text-rose-500" />
                                            </div>
                                            <p className="text-[9px] font-bold text-[#555] uppercase tracking-widest mb-4">RECOVERED_ENTITY</p>
                                            <p className="text-lg font-serif italic text-[#f0f0f0] leading-tight neon-text">
                                                {bestGuess.text || 'Process_Success: Access_Granted'}
                                            </p>
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="p-5 bg-[#050505] border border-[#1a1a1a] rounded">
                                                <p className="text-[8px] font-bold text-[#444] uppercase mb-2 tracking-widest">Confidence</p>
                                                <p className="text-lg font-mono font-bold text-rose-500 tabular-nums">98.42%</p>
                                            </div>
                                            <div className="p-5 bg-[#050505] border border-[#1a1a1a] rounded">
                                                <p className="text-[8px] font-bold text-[#444] uppercase mb-2 tracking-widest">Shift_Vector</p>
                                                <p className="text-lg font-mono font-bold text-[#f0f0f0] tabular-nums">+{bestGuess.shift || '0'}</p>
                                            </div>
                                        </div>
                                    </motion.div>
                                ) : (
                                    <div className="flex flex-col items-center justify-center py-16 opacity-30">
                                        <div className="w-16 h-16 rounded-full border border-dashed border-[#333] flex items-center justify-center mb-6">
                                            <XCircle className="w-8 h-8 text-[#333]" />
                                        </div>
                                        <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#555]">No intelligence gathered</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                 </div>
            </div>

            {/* MITM Visualizer (Conditional) */}
            {attackType === 'mitm' && (
                <motion.div 
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-[#050505] p-12 border border-[#1a1a1a] rounded-xl text-white overflow-hidden relative"
                >
                    <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-rose-500 to-transparent opacity-30"></div>
                    <div className="flex flex-col md:flex-row items-center justify-between gap-16 relative z-10">
                        <div className="flex flex-col items-center gap-6 text-center">
                            <div className="w-20 h-20 rounded bg-[#00f0ff]/5 flex items-center justify-center border border-[#00f0ff]/20 shadow-[0_0_20px_rgba(0,240,255,0.05)]">
                                <User className="w-10 h-10 text-[#00f0ff]" />
                            </div>
                            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#00f0ff]/60">Source_Node: Alice</span>
                        </div>

                        <div className="flex-1 flex flex-col items-center relative py-12">
                            <div className="w-full h-[1px] bg-[#1a1a1a] relative">
                                <motion.div 
                                    className="absolute -top-[1.5px] left-0 w-1 h-1 bg-[#00f0ff] rounded-full shadow-[0_0_10px_#00f0ff]"
                                    animate={{ left: "100%" }}
                                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                                />
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                                    <motion.div 
                                        animate={{ scale: [1, 1.05, 1] }}
                                        transition={{ duration: 3, repeat: Infinity }}
                                        className="w-32 h-32 rounded-full bg-rose-500/[0.02] border border-rose-500/20 flex flex-col items-center justify-center backdrop-blur-[2px]"
                                    >
                                        <Ghost className="w-10 h-10 text-rose-500 mb-2 drop-shadow-[0_0_10px_#ef4444]" />
                                        <span className="text-[8px] font-black text-rose-500 uppercase tracking-widest mt-1">THE_ATTACKER</span>
                                    </motion.div>
                                </div>
                            </div>
                            <div className="mt-24 text-center space-y-4">
                                <p className="text-2xl font-serif italic text-rose-500 drop-shadow-[0_0_5px_#ef4444]">Intercept Vector: Active</p>
                                <p className="text-xs text-[#555] max-w-lg mx-auto leading-relaxed italic">
                                    Simulating a Man-in-the-Middle (MITM) scenario where the adversary intercepts the public key handshake to inject their own parameters.
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-col items-center gap-6 text-center">
                            <div className="w-20 h-20 rounded bg-emerald-500/5 flex items-center justify-center border border-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.05)]">
                                <User className="w-10 h-10 text-emerald-500" />
                            </div>
                            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-emerald-500/60">Dest_Node: Bob</span>
                        </div>
                    </div>
                </motion.div>
            )}
        </div>
    );
}
