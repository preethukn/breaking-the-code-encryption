import React, { useState } from 'react';
import { 
    Hash, 
    RefreshCw, 
    Copy, 
    ShieldCheck, 
    AlertTriangle,
    AlignLeft,
    CheckCircle2,
    Binary
} from 'lucide-react';
import { modern } from '../lib/crypto/modern';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export default function HashingModule() {
    const [input, setInput] = useState('');
    const [hashes, setHashes] = useState<any>(null);
    const [compareText, setCompareText] = useState('');
    const [match, setMatch] = useState<boolean | null>(null);

    const generateHashes = () => {
        if (!input) return;
        setHashes({
            sha256: modern.hashing.sha256(input),
            sha1: modern.hashing.sha1(input),
            md5: modern.hashing.md5(input)
        });
    };

    const verifyIntegrity = () => {
        if (!input || !compareText) return;
        const currentHash = modern.hashing.sha256(input);
        const compareHash = compareText.length === 64 ? compareText : modern.hashing.sha256(compareText);
        setMatch(currentHash === compareHash);
    };

    return (
        <div className="space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Generation */}
                <div className="bg-[#0e0e0e] p-10 border border-[#1a1a1a] rounded transition-all hover:border-[#00f0ff]/20 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity">
                        <Hash className="w-56 h-56" />
                    </div>
                    
                    <div className="flex items-center gap-5 mb-10 relative z-10">
                        <div className="w-12 h-12 bg-[#00f0ff]/5 border border-[#00f0ff]/10 rounded flex items-center justify-center">
                            <Hash className="w-6 h-6 text-[#00f0ff]" />
                        </div>
                        <div>
                            <h3 className="text-2xl font-serif italic text-white">Digest_Suite</h3>
                            <p className="text-[10px] font-bold text-[#555] tracking-[0.3em] uppercase">Multi-Scalar Hashing Protocol</p>
                        </div>
                    </div>

                    <div className="space-y-8 relative z-10">
                        <div className="space-y-3">
                             <label className="text-[9px] font-black text-[#555] uppercase tracking-[0.2em] mb-1">Input Data Stream</label>
                             <textarea 
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                className="w-full h-40 bg-[#050505] border border-[#1a1a1a] rounded p-6 text-sm font-mono text-[#f0f0f0] focus:outline-none focus:border-[#00f0ff]/30 transition-all custom-scrollbar"
                                placeholder="Enter_Raw_Buffer..."
                             />
                        </div>

                        <button 
                            onClick={generateHashes}
                            disabled={!input}
                            className="w-full py-4 bg-[#00f0ff] text-black rounded font-black uppercase tracking-[0.3em] text-[10px] hover:bg-white transition-all shadow-[0_0_20px_rgba(0,240,255,0.1)] active:scale-[0.98]"
                        >
                            <Binary className="w-4 h-4" /> Initialize Fingerprint
                        </button>

                        <AnimatePresence>
                            {hashes && (
                                <motion.div 
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    className="space-y-6 pt-8 border-t border-[#1a1a1a]"
                                >
                                    {[
                                        { label: 'SHA-256', value: hashes.sha256, color: 'text-[#00f0ff]', bg: 'bg-[#00f0ff]/[0.02]' },
                                        { label: 'SHA-1', value: hashes.sha1, color: 'text-amber-500', bg: 'bg-amber-500/[0.02]' },
                                        { label: 'MD5', value: hashes.md5, color: 'text-rose-500', bg: 'bg-rose-500/[0.02]' }
                                    ].map((h) => (
                                        <div key={h.label} className="space-y-2 group/hashitem">
                                            <div className="flex justify-between items-center px-1">
                                                <span className={cn("text-[9px] font-black uppercase tracking-[0.2em] opacity-40 group-hover/hashitem:opacity-100 transition-opacity", h.color)}>{h.label}</span>
                                                <button 
                                                    onClick={() => navigator.clipboard.writeText(h.value)}
                                                    className="opacity-0 group-hover/hashitem:opacity-40 hover:!opacity-100 transition-all text-[#f0f0f0]"
                                                >
                                                     <Copy className="w-3 h-3" />
                                                </button>
                                            </div>
                                            <div className={cn("p-5 rounded font-mono text-[11px] break-all border border-[#1a1a1a] group-hover/hashitem:border-[#333] transition-all cursor-text text-[#bbb]", h.bg)}>
                                                {h.value}
                                            </div>
                                        </div>
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                {/* Integrity Verification */}
                <div className="bg-[#050505] p-10 border border-[#1a1a1a] rounded relative transition-all group overflow-hidden">
                    <div className="absolute top-0 right-0 p-10 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity">
                        <ShieldCheck className="w-64 h-64" />
                    </div>
                    
                    <div className="flex items-center gap-5 mb-10 relative z-10">
                        <div className="w-12 h-12 bg-amber-500/5 border border-amber-500/10 rounded flex items-center justify-center">
                            <ShieldCheck className="w-6 h-6 text-amber-500" />
                        </div>
                        <div>
                            <h3 className="text-2xl font-serif italic text-white">Integrity_Link</h3>
                            <p className="text-[10px] font-bold text-[#555] tracking-[0.3em] uppercase">Verification Gateway Vector</p>
                        </div>
                    </div>

                    <div className="space-y-8 relative z-10">
                        <div className="space-y-6 p-8 bg-[#0e0e0e]/50 border border-[#1a1a1a] rounded">
                            <div className="space-y-3">
                                <label className="text-[9px] font-black text-[#444] uppercase tracking-[0.2em]">Expected Digest Source</label>
                                <textarea 
                                    value={compareText}
                                    onChange={(e) => setCompareText(e.target.value)}
                                    className="w-full h-32 bg-[#050505] border border-[#1a1a1a] rounded p-5 text-xs font-mono text-amber-500/80 focus:outline-none focus:border-amber-500/30 transition-all placeholder:text-[#222]"
                                    placeholder="Paste_Verification_Buffer..."
                                />
                            </div>

                            <button 
                                onClick={verifyIntegrity}
                                disabled={!input || !compareText}
                                className="w-full py-4 bg-amber-500 text-black rounded font-black uppercase tracking-[0.3em] text-[10px] hover:bg-white transition-all shadow-[0_0_20px_rgba(245,158,11,0.1)] active:scale-[0.98]"
                            >
                                Compare Vectors
                            </button>
                        </div>

                        <AnimatePresence mode="wait">
                            {match !== null && (
                                <motion.div 
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className={cn(
                                        "p-10 rounded border text-center flex flex-col items-center gap-6",
                                        match ? "bg-emerald-500/5 border-emerald-500/20 text-emerald-500" : "bg-rose-500/5 border-rose-500/20 text-rose-500"
                                    )}
                                >
                                    <div className={cn(
                                        "w-16 h-16 rounded-full flex items-center justify-center shadow-2xl relative",
                                        match ? "bg-emerald-500 text-black" : "bg-rose-500 text-black"
                                    )}>
                                        <div className="absolute inset-0 rounded-full animate-ping opacity-20 bg-current" />
                                        {match ? <CheckCircle2 className="w-8 h-8" /> : <AlertTriangle className="w-8 h-8" />}
                                    </div>
                                    <div>
                                        <h4 className="text-2xl font-serif italic mb-2">
                                            {match ? 'Checksum_Identity' : 'Entropy_Mismatch'}
                                        </h4>
                                        <p className="text-[10px] font-black tracking-[0.3em] uppercase font-mono opacity-60">
                                            {match ? 'DATA_INTEGRITY_STABLE_100%' : 'INTEGRITY_VIOLATION_DETECTED'}
                                        </p>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div className="p-8 bg-[#0e0e0e]/30 border-l border-[#1a1a1a] space-y-4">
                            <h5 className="text-[9px] font-black uppercase tracking-[0.2em] text-[#444]">Security Advisory</h5>
                            <p className="text-xs text-[#555] leading-relaxed italic pr-4">
                                Legacy hashing algorithms (MD5, SHA-1) are designated as collision-prone. For cryptographically secure integrity, use SHA-256 or BLAKE2 series.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
