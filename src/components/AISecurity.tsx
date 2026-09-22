import React, { useState } from 'react';
import { 
    BrainCircuit, 
    ShieldAlert, 
    ShieldCheck, 
    Sparkles, 
    Terminal, 
    AlertTriangle,
    Zap,
    Search,
    MessageSquare,
    Lightbulb,
    Lock
} from 'lucide-react';
import { analyzePasswordSecurity, predictCipherVulnerability, recommendAlgorithm } from '../services/aiService';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export default function AISecurity() {
    const [password, setPassword] = useState('');
    const [passwordAnalysis, setPasswordAnalysis] = useState<any>(null);
    const [isAnalyzingPassword, setIsAnalyzingPassword] = useState(false);

    const [cipherName, setCipherName] = useState('Caesar');
    const [context, setContext] = useState('Protecting sensitive financial data in 2026');
    const [vulnPrediction, setVulnPrediction] = useState<any>(null);
    const [isPredicting, setIsPredicting] = useState(false);

    const [useCase, setUseCase] = useState('I need to encrypt medical records for sharing over the public internet.');
    const [recommendation, setRecommendation] = useState<any>(null);
    const [isRecommending, setIsRecommending] = useState(false);

    const handlePasswordAnalysis = async () => {
        setIsAnalyzingPassword(true);
        const result = await analyzePasswordSecurity(password);
        setPasswordAnalysis(result);
        setIsAnalyzingPassword(false);
    };

    const handleVulnPrediction = async () => {
        setIsPredicting(true);
        const result = await predictCipherVulnerability(cipherName, context);
        setVulnPrediction(result);
        setIsPredicting(false);
    };

    const handleRecommendation = async () => {
        setIsRecommending(true);
        const result = await recommendAlgorithm(useCase);
        setRecommendation(result);
        setIsRecommending(false);
    };

    return (
        <div className="space-y-10">
            {/* Password Security Section */}
            <div className="bg-[#0e0e0e] p-10 border border-[#1a1a1a] rounded-xl relative overflow-hidden transition-all group hover:border-[#00f0ff]/20">
                <div className="absolute top-0 right-0 p-10 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity pointer-events-none">
                    <Lock className="w-64 h-64" />
                </div>
                 <div className="flex items-center gap-6 mb-10 relative z-10">
                    <div className="w-12 h-12 bg-[#00f0ff]/5 rounded flex items-center justify-center border border-[#00f0ff]/10">
                        <Lock className="w-6 h-6 text-[#00f0ff]" />
                    </div>
                    <div>
                        <h3 className="text-2xl font-serif italic text-[#f0f0f0]">Intelligent Vector Auditor</h3>
                        <p className="text-[9px] uppercase tracking-[0.3em] text-[#555]">Zero-Knowledge Pattern Analysis</p>
                    </div>
                 </div>

                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
                    <div className="space-y-6">
                        <label className="text-[9px] font-bold text-[#555] uppercase tracking-widest">Candidate Credential Buffer</label>
                        <div className="relative">
                            <input 
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-[#050505] border border-[#1a1a1a] rounded px-6 py-5 text-sm font-mono focus:outline-none focus:border-[#00f0ff]/30 transition-all text-[#00f0ff] tracking-widest"
                                placeholder="••••••••••••"
                            />
                            <button 
                                onClick={handlePasswordAnalysis}
                                disabled={!password || isAnalyzingPassword}
                                className="absolute right-3 top-1/2 -translate-y-1/2 px-8 h-[70%] bg-[#00f0ff] text-black rounded font-black text-[10px] uppercase tracking-widest hover:bg-white disabled:bg-[#1a1a1a] disabled:text-[#333] transition-all flex items-center gap-3 overflow-hidden group/btn"
                            >
                                {isAnalyzingPassword ? <RefreshCw className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                                Analyze
                            </button>
                        </div>
                        <p className="text-[10px] text-[#444] italic">"AI_CORE evaluating entropy, dictionary clusters, and leetspeak transposition."</p>
                    </div>

                    <div className="bg-[#050505] border border-[#1a1a1a] rounded-xl p-8 min-h-[220px] flex flex-col relative">
                        <AnimatePresence mode="wait">
                            {passwordAnalysis ? (
                                <motion.div 
                                    key="analysis"
                                    initial={{ opacity: 0, scale: 0.98 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="space-y-8 h-full"
                                >
                                    <div className="flex justify-between items-center">
                                         <div className="flex items-center gap-3">
                                            {passwordAnalysis.strength === 'strong' ? (
                                                <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                                                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                                                </div>
                                            ) : (
                                                <div className="w-8 h-8 rounded-full bg-rose-500/10 flex items-center justify-center border border-rose-500/20">
                                                    <ShieldAlert className="w-4 h-4 text-rose-500" />
                                                </div>
                                            )}
                                            <span className={cn(
                                                "text-[10px] font-black uppercase tracking-[0.2em] italic",
                                                passwordAnalysis.strength === 'strong' ? "text-emerald-500" : "text-rose-500"
                                            )}>
                                                {passwordAnalysis.strength} Strength Verified
                                            </span>
                                         </div>
                                         <span className="text-3xl font-serif italic font-bold text-[#f0f0f0] tabular-nums opacity-20">0{passwordAnalysis.score}/10</span>
                                    </div>

                                    <div className="grid grid-cols-1 gap-8">
                                        <div className="space-y-3">
                                            <p className="text-[9px] font-bold text-[#555] uppercase tracking-widest">Identified Risks</p>
                                            <div className="flex flex-wrap gap-2">
                                                {passwordAnalysis.vulnerabilities.map((v: string) => (
                                                    <span key={v} className="bg-rose-500/5 text-rose-500/70 border border-rose-500/10 px-3 py-1 rounded text-[9px] font-mono">{v}</span>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="space-y-3">
                                            <p className="text-[9px] font-bold text-[#555] uppercase tracking-widest">Mitigation Strategy</p>
                                            <div className="flex flex-wrap gap-2">
                                                {passwordAnalysis.improvements.map((v: string) => (
                                                    <span key={v} className="bg-[#00f0ff]/5 text-[#00f0ff]/70 border border-[#00f0ff]/10 px-3 py-1 rounded text-[9px] font-mono">{v}</span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ) : (
                                <div className="flex-1 flex flex-col items-center justify-center opacity-10 text-center p-6 transition-all group-hover:opacity-20 translate-y-2">
                                    <Terminal className="w-12 h-12 mb-6 text-[#555]" />
                                    <p className="text-[9px] font-bold uppercase tracking-[0.4em] text-[#555]">Awaiting Buffer Upload</p>
                                </div>
                            )}
                        </AnimatePresence>
                    </div>
                 </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {/* Vulnerability Prediction */}
                <div className="bg-[#0a0a0a] border border-[#1a1a1a] p-10 rounded-xl text-white relative group overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity">
                        <BrainCircuit className="w-48 h-48" />
                    </div>
                    <div className="flex items-center gap-4 mb-10 relative z-10">
                        <div className="w-10 h-10 bg-rose-500/5 rounded flex items-center justify-center border border-rose-500/10">
                            <BrainCircuit className="w-5 h-5 text-rose-500 shadow-[0_0_10px_#ef4444]" />
                        </div>
                        <h3 className="text-xl font-serif italic text-[#f0f0f0]">Cipher Vulnerability Forensics</h3>
                    </div>

                    <div className="space-y-8 relative z-10">
                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-3">
                                <label className="text-[9px] font-bold text-[#555] uppercase tracking-widest">Target Algorithm</label>
                                <select 
                                    value={cipherName}
                                    onChange={(e) => setCipherName(e.target.value)}
                                    className="w-full bg-[#050505] border border-[#1a1a1a] rounded p-3 text-[11px] font-bold uppercase tracking-widest focus:outline-none focus:border-[#00f0ff]/30 text-[#bbb]"
                                >
                                    <option className="bg-[#0a0a0a]">Caesar</option>
                                    <option className="bg-[#0a0a0a]">Vigenere</option>
                                    <option className="bg-[#0a0a0a]">DES</option>
                                    <option className="bg-[#0a0a0a]">RSA-1024</option>
                                    <option className="bg-[#0a0a0a]">MD5</option>
                                </select>
                            </div>
                            <div className="space-y-3">
                                <label className="text-[9px] font-bold text-[#555] uppercase tracking-widest">Risk Assessment</label>
                                <div className={cn(
                                    "p-3 rounded font-black text-center text-[10px] tracking-[0.2em] uppercase border shadow-sm",
                                    vulnPrediction?.riskLevel === 'high' ? "bg-rose-500/5 border-rose-500/20 text-rose-500" :
                                    vulnPrediction?.riskLevel === 'medium' ? "bg-amber-500/5 border-amber-500/20 text-amber-500" :
                                    vulnPrediction?.riskLevel === 'low' ? "bg-emerald-500/5 border-emerald-500/20 text-emerald-500" :
                                    "bg-[#050505] border-[#1a1a1a] text-[#333]"
                                )}>
                                    {vulnPrediction?.riskLevel || 'IDLE'}
                                </div>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <label className="text-[9px] font-bold text-[#555] uppercase tracking-widest">Deployment Context</label>
                            <textarea 
                                value={context}
                                onChange={(e) => setContext(e.target.value)}
                                className="w-full h-24 bg-[#050505] border border-[#1a1a1a] rounded px-6 py-4 text-xs font-mono focus:outline-none focus:border-[#00f0ff]/30 text-[#bbb] custom-scrollbar"
                            />
                        </div>

                        <button 
                            onClick={handleVulnPrediction}
                            disabled={isPredicting || !context}
                            className="w-full py-4 bg-[#111] border border-[#1a1a1a] text-[#f0f0f0] rounded font-black uppercase tracking-[0.3em] text-[10px] hover:bg-[#00f0ff] hover:text-black hover:border-[#00f0ff] transition-all flex items-center justify-center gap-3"
                        >
                            {isPredicting ? <RefreshCw className="w-4 h-4 animate-spin text-rose-500" /> : <Search className="w-4 h-4" />}
                            Execute Predictive Scan
                        </button>

                        {vulnPrediction && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-8 bg-[#050505] rounded-xl border border-[#1a1a1a] space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-8 h-8 rounded bg-rose-500/5 border border-rose-500/10 flex items-center justify-center shrink-0">
                                        <AlertTriangle className="w-4 h-4 text-rose-500" />
                                    </div>
                                    <div>
                                        <p className="text-[9px] font-bold uppercase tracking-widest text-[#555] mb-2">Primary Threat Vectors</p>
                                        <div className="flex flex-wrap gap-2">
                                            {vulnPrediction.commonAttacks.map((att: string) => (
                                                <span key={att} className="text-[10px] text-rose-400 font-mono tracking-tighter">{att}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-8 h-8 rounded bg-[#00f0ff]/5 border border-[#00f0ff]/10 flex items-center justify-center shrink-0">
                                        <Lightbulb className="w-4 h-4 text-[#00f0ff]" />
                                    </div>
                                    <div>
                                        <p className="text-[9px] font-bold uppercase tracking-widest text-[#555] mb-2">AI-Derived Countermeasure</p>
                                        <p className="text-[11px] italic text-[#bbb] leading-relaxed">{vulnPrediction.mitigation}</p>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </div>
                </div>

                {/* Algorithm Advisor */}
                <div className="bg-[#0e0e0e] border border-[#1a1a1a] p-10 rounded-xl relative group overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity">
                        <Sparkles className="w-48 h-48" />
                    </div>
                    <div className="flex items-center gap-4 mb-10 relative z-10">
                        <div className="w-10 h-10 bg-[#00f0ff]/5 rounded flex items-center justify-center border border-[#00f0ff]/10">
                            <Sparkles className="w-5 h-5 text-[#00f0ff] shadow-[0_0_10px_#00f0ff]" />
                        </div>
                        <h3 className="text-xl font-serif italic text-[#f0f0f0]">Smart Cryptographic Synthesis</h3>
                    </div>

                    <div className="space-y-8 relative z-10">
                        <div className="space-y-3">
                             <label className="text-[9px] font-bold text-[#555] uppercase tracking-widest">Protocol Requirements / Ops Environment</label>
                             <textarea 
                                value={useCase}
                                onChange={(e) => setUseCase(e.target.value)}
                                className="w-full h-32 bg-[#050505] border border-[#1a1a1a] rounded px-6 py-5 text-sm italic focus:outline-none focus:border-[#00f0ff]/30 text-[#bbb] custom-scrollbar"
                             />
                        </div>

                        <button 
                            onClick={handleRecommendation}
                            disabled={isRecommending || !useCase}
                            className="w-full py-4 bg-[#111] border border-[#1a1a1a] text-[#f0f0f0] rounded font-black uppercase tracking-[0.3em] text-[10px] hover:bg-[#00f0ff] hover:text-black hover:border-[#00f0ff] transition-all flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(0,0,0,0.2)]"
                        >
                            {isRecommending ? <RefreshCw className="w-4 h-4 animate-spin text-[#00f0ff]" /> : <MessageSquare className="w-4 h-4" />}
                            Synthesize Optimal Vector
                        </button>

                        {recommendation && (
                            <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="space-y-8">
                                <div className="p-8 bg-[#050505] border border-[#00f0ff]/20 rounded-xl relative overflow-hidden group/rec">
                                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover/rec:opacity-10 transition-opacity">
                                        <ShieldCheck className="w-24 h-24 text-[#00f0ff]" />
                                    </div>
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-2 h-2 rounded-full bg-[#00f0ff] animate-pulse"></div>
                                        <span className="text-[9px] font-black uppercase text-[#00f0ff] tracking-[0.3em]">AI_SYNTH_RECOMMENDATION</span>
                                    </div>
                                    <p className="text-3xl font-serif italic font-bold text-[#f0f0f0] mb-4 tracking-tighter uppercase">{recommendation.recommendedAlgorithm}</p>
                                    <p className="text-xs font-medium text-[#777] leading-relaxed border-l-2 border-[#1a1a1a] pl-6 italic">{recommendation.reasoning}</p>
                                </div>
                                <div className="space-y-4">
                                    <p className="text-[9px] font-bold text-[#555] uppercase tracking-widest">Secondary Security Tiers</p>
                                    <div className="flex flex-wrap gap-3">
                                        {recommendation.alternativeOptions.map((opt: string) => (
                                            <span key={opt} className="bg-[#111] px-4 py-2 rounded text-[10px] font-bold text-[#bbb] border border-[#1a1a1a] transition-colors hover:border-[#00f0ff]/30 cursor-default">{opt}</span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

import { RefreshCw } from 'lucide-react';
