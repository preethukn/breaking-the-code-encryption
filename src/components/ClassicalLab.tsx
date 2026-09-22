import React, { useState } from 'react';
import { caesar, vigenere, railFence } from '../lib/crypto/classical';
import { 
    Key, 
    Zap, 
    ChevronRight, 
    RotateCcw, 
    ArrowRightLeft,
    Terminal,
    Info,
    CheckCircle2,
    Copy,
    RefreshCw
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db, auth } from '../lib/firebase';

type CipherType = 'caesar' | 'vigenere' | 'railfence' | 'playfair' | 'hill';

export default function ClassicalLab() {
    const [selectedCipher, setSelectedCipher] = useState<CipherType>('caesar');
    const [mode, setMode] = useState<'encrypt' | 'decrypt'>('encrypt');
    const [input, setInput] = useState('');
    const [key, setKey] = useState('3');
    const [result, setResult] = useState('');
    const [steps, setSteps] = useState<string[]>([]);
    const [isExecuting, setIsExecuting] = useState(false);

    const handleExecute = async () => {
        setIsExecuting(true);
        const startTime = performance.now();
        let output = '';
        const currentSteps: string[] = [];

        try {
            switch (selectedCipher) {
                case 'caesar':
                    const shift = parseInt(key) || 0;
                    currentSteps.push(`PROTOCOL_INIT: Caesar rotation set to ${shift}`);
                    currentSteps.push(`RAW_INPUT_RECEIVED: Length ${input.length}`);
                    output = mode === 'encrypt' ? caesar.encrypt(input, shift) : caesar.decrypt(input, shift);
                    currentSteps.push(`ALGO_PROCESSING: Alphabetic transposition complete`);
                    currentSteps.push(`STREAM_FINALIZED: Transformation successful`);
                    break;
                case 'vigenere':
                    currentSteps.push(`PROTOCOL_INIT: Vigenère polyalphabetic key verified`);
                    output = mode === 'encrypt' ? vigenere.encrypt(input, key) : vigenere.decrypt(input, key);
                    currentSteps.push(`ALGO_PROCESSING: Key-stream alignment finalized`);
                    currentSteps.push(`STREAM_FINALIZED: Result ready for extraction`);
                    break;
                case 'railfence':
                    const rails = parseInt(key) || 2;
                    currentSteps.push(`PROTOCOL_INIT: Rail Fence zigzag depth set to ${rails}`);
                    output = mode === 'encrypt' ? railFence.encrypt(input, rails) : railFence.decrypt(input, rails);
                    currentSteps.push(`ALGO_PROCESSING: Transposition matrix populated`);
                    currentSteps.push(`STREAM_FINALIZED: Success`);
                    break;
                default:
                    output = "PENDING_IMPLEMENTATION: Check back soon.";
            }

            setResult(output);
            setSteps(currentSteps);

            // Log to Firestore
            if (auth.currentUser) {
                await addDoc(collection(db, 'simulations'), {
                    userId: auth.currentUser.uid,
                    algorithm: selectedCipher,
                    type: mode,
                    plaintext: mode === 'encrypt' ? input : output,
                    ciphertext: mode === 'encrypt' ? output : input,
                    key: key,
                    executionTime: performance.now() - startTime,
                    timestamp: new Date().toISOString()
                });
            }

        } catch (err) {
            console.error(err);
        } finally {
            setIsExecuting(false);
        }
    };

    const generateKey = () => {
        if (selectedCipher === 'caesar') setKey(Math.floor(Math.random() * 25 + 1).toString());
        if (selectedCipher === 'vigenere') {
            const words = ['SECRET', 'CRYPTO', 'SHIELD', 'ALPHA', 'BRAVO'];
            setKey(words[Math.floor(Math.random() * words.length)]);
        }
        if (selectedCipher === 'railfence') setKey(Math.floor(Math.random() * 5 + 2).toString());
    };

    return (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
            <div className="xl:col-span-4 space-y-8">
                <div className="bg-[#0e0e0e] p-8 border border-[#1a1a1a] rounded-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-[0.03] pointer-events-none">
                        <Key className="w-24 h-24" />
                    </div>
                    <h3 className="text-xl font-serif italic text-[#f0f0f0] mb-8 flex items-center gap-3">
                        <Key className="w-5 h-5 text-[#00f0ff]" /> Algorithm Selection
                    </h3>
                    <div className="space-y-3">
                        {(['caesar', 'vigenere', 'railfence', 'playfair', 'hill'] as CipherType[]).map((c) => (
                            <button
                                key={c}
                                onClick={() => setSelectedCipher(c)}
                                className={cn(
                                    "w-full flex items-center justify-between p-5 rounded transition-all border group",
                                    selectedCipher === c 
                                        ? "bg-[#111] text-[#00f0ff] border-[#00f0ff]/30 shadow-[0_0_15px_rgba(0,240,255,0.05)]" 
                                        : "bg-[#050505] text-[#555] border-[#1a1a1a] hover:border-[#333] hover:text-[#bbb]"
                                )}
                            >
                                <span className={cn("font-bold uppercase tracking-[0.2em] text-[9px]", selectedCipher === c ? "text-[#00f0ff]" : "text-[#555]")}>{c} cipher</span>
                                {selectedCipher === c ? (
                                    <div className="w-1.5 h-1.5 rounded-full bg-[#00f0ff] shadow-[0_0_8px_#00f0ff]" />
                                ) : (
                                    <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="bg-[#0a0a0a] p-8 rounded-xl border border-[#1a1a1a] text-white">
                    <h3 className="text-xl font-serif italic text-[#f0f0f0] mb-8 flex items-center gap-3">
                        <Zap className="w-5 h-5 text-[#00f0ff]" /> Vector Configuration
                    </h3>
                    <div className="space-y-8">
                        <div className="flex bg-[#050505] p-1 rounded border border-[#1a1a1a]">
                            <button 
                                onClick={() => setMode('encrypt')}
                                className={cn(
                                    "flex-1 py-2 text-[10px] font-bold uppercase tracking-widest rounded transition-all",
                                    mode === 'encrypt' ? "bg-[#111] text-[#00f0ff] border border-[#00f0ff]/20" : "text-[#555] opacity-50 hover:opacity-100"
                                )}
                            >Encryption</button>
                            <button 
                                onClick={() => setMode('decrypt')}
                                className={cn(
                                    "flex-1 py-2 text-[10px] font-bold uppercase tracking-widest rounded transition-all",
                                    mode === 'decrypt' ? "bg-[#111] text-[#00f0ff] border border-[#00f0ff]/20" : "text-[#555] opacity-50 hover:opacity-100"
                                )}
                            >Decryption</button>
                        </div>

                        <div className="space-y-4">
                            <label className="text-[9px] font-bold text-[#555] uppercase tracking-widest">Secret Key / Salt</label>
                            <div className="relative">
                                <input 
                                    type="text" 
                                    value={key}
                                    onChange={(e) => setKey(e.target.value)}
                                    placeholder="Enter Key..."
                                    className="w-full bg-[#050505] border border-[#1a1a1a] rounded px-6 py-4 text-sm font-mono focus:outline-none focus:border-[#00f0ff]/50 text-[#00f0ff] transition-all tracking-tighter"
                                />
                                <button 
                                    onClick={generateKey}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-[#444] hover:text-[#00f0ff] hover:bg-[#00f0ff]/5 rounded transition-all"
                                >
                                    <RefreshCw className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="xl:col-span-8 flex flex-col gap-10">
                <div className="bg-[#0e0e0e] p-10 border border-[#1a1a1a] rounded-xl flex-1 flex flex-col shadow-sm relative overflow-hidden">
                    <div className="flex justify-between items-center mb-10">
                         <h3 className="text-xl font-serif italic text-[#f0f0f0] flex items-center gap-4">
                            <div className="w-10 h-10 bg-[#00f0ff]/5 rounded flex items-center justify-center">
                                <ArrowRightLeft className="w-5 h-5 text-[#00f0ff]" />
                            </div>
                            <span className="capitalize">{mode}ion Chamber</span>
                         </h3>
                         <div className="flex gap-4">
                            <button 
                                onClick={() => { setInput(''); setResult(''); setSteps([]); }}
                                className="p-3 text-[#555] hover:text-rose-400 hover:bg-rose-400/5 rounded transition-all border border-transparent hover:border-rose-400/20"
                            >
                                <RotateCcw className="w-5 h-5" />
                            </button>
                         </div>
                    </div>

                    <div className="space-y-8 flex-1 flex flex-col">
                        <div className="space-y-3">
                            <label className="text-[9px] font-bold text-[#555] uppercase tracking-widest">Original Message Source</label>
                            <textarea 
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Quantum level security starts with text..."
                                className="w-full h-40 bg-[#050505] border border-[#1a1a1a] rounded-xl p-8 text-sm font-mono focus:outline-none focus:border-[#00f0ff]/30 transition-all text-[#bbb] custom-scrollbar"
                            />
                        </div>

                        <button 
                            disabled={!input || isExecuting}
                            onClick={handleExecute}
                            className={cn(
                                "w-full py-5 rounded font-black uppercase tracking-[0.3em] text-[10px] transition-all flex items-center justify-center gap-4",
                                isExecuting 
                                    ? "bg-[#111] text-[#444] border border-[#1a1a1a]" 
                                    : "bg-[#00f0ff] text-black hover:bg-white active:scale-95 shadow-xl shadow-[#00f0ff]/5"
                            )}
                        >
                            {isExecuting ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
                            Execute {selectedCipher} Protocol
                        </button>

                        <div className="space-y-3 flex-1">
                            <label className="text-[9px] font-bold text-[#555] uppercase tracking-widest">Computed Stream Result</label>
                            <div className="relative group/output">
                                <div className="w-full min-h-[140px] bg-[#050505] text-[#00f0ff] p-8 rounded-xl font-mono text-sm break-all border border-[#1a1a1a] selection:bg-[#00f0ff] selection:text-black custom-scrollbar">
                                    {result || <span className="opacity-20 italic font-sans text-xs tracking-wider">Awaiting computation...</span>}
                                </div>
                                {result && (
                                    <button 
                                        onClick={() => navigator.clipboard.writeText(result)}
                                        className="absolute top-6 right-6 p-2 text-[#555] hover:text-[#00f0ff] hover:bg-[#00f0ff]/5 rounded transition-all border border-transparent hover:border-[#00f0ff]/20"
                                    >
                                        <Copy className="w-4 h-4" />
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Execution Pipeline (Visualizer) */}
                <div className="bg-[#0e0e0e] border border-[#1a1a1a] rounded-xl p-10 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-10 opacity-[0.02] pointer-events-none">
                        <Terminal className="w-48 h-48" />
                    </div>
                     <h4 className="text-xl font-serif italic text-[#f0f0f0] mb-10 flex items-center gap-4 relative z-10">
                        <Terminal className="w-5 h-5 text-[#00f0ff]" /> System Process Trace
                     </h4>
                     <div className="space-y-4 relative z-10 transition-all">
                        {steps.length > 0 ? (
                            steps.map((step, i) => (
                                <motion.div 
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    key={i} 
                                    className="flex items-center gap-4 text-xs font-mono"
                                >
                                    <span className="text-[#00f0ff] opacity-40 shrink-0 tabular-nums">0{i+1}</span>
                                    <span className="text-[#bbb] tracking-tight">{step}</span>
                                    <div className="ml-auto w-4 h-4 bg-emerald-500/10 rounded-full flex items-center justify-center border border-emerald-500/20">
                                        <CheckCircle2 className="w-2.5 h-2.5 text-emerald-500" />
                                    </div>
                                </motion.div>
                            ))
                        ) : (
                            <div className="flex flex-col items-center justify-center py-10 opacity-20">
                                <Info className="w-10 h-10 mb-4 text-[#444]" />
                                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#555]">Tracing Engine Idle</p>
                            </div>
                        )}
                     </div>
                </div>
            </div>
        </div>
    );
}

import { ShieldCheck } from 'lucide-react';
