import React, { useState } from 'react';
import { modern, securityEvaluation } from '../lib/crypto/modern';
import { 
    Lock, 
    Key, 
    RefreshCw, 
    ShieldCheck, 
    Copy,
    BrainCircuit,
    Info,
    ArrowRightLeft,
    CheckCircle2,
    LockKeyhole,
    Cpu
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { addDoc, collection } from 'firebase/firestore';
import { db, auth } from '../lib/firebase';

type ModernCipherType = 'AES' | 'DES' | '3DES' | 'RSA';

export default function ModernLab() {
    const [selectedCipher, setSelectedCipher] = useState<ModernCipherType>('AES');
    const [mode, setMode] = useState<'encrypt' | 'decrypt'>('encrypt');
    const [input, setInput] = useState('');
    const [key, setKey] = useState('super-secret-key');
    const [rsaKeys, setRsaKeys] = useState<{ publicKey: string, privateKey: string } | null>(null);
    const [rsaPublicKey, setRsaPublicKey] = useState('');
    const [rsaPrivateKey, setRsaPrivateKey] = useState('');
    const [result, setResult] = useState('');
    const [isExecuting, setIsExecuting] = useState(false);
    const [stats, setStats] = useState<any>(null);

    const handleExecute = async () => {
        setIsExecuting(true);
        const startTime = performance.now();
        let output = '';

        try {
            if (selectedCipher === 'RSA') {
                if (mode === 'encrypt') {
                    output = modern.rsa.encrypt(input, rsaPublicKey);
                } else {
                    output = modern.rsa.decrypt(input, rsaPrivateKey) || 'ERROR: INVALID KEY OR DATA';
                }
            } else {
                const algo = selectedCipher === 'AES' ? modern.aes : (selectedCipher === 'DES' ? modern.des : modern.tripleDes);
                output = mode === 'encrypt' ? algo.encrypt(input, key) : (algo.decrypt(input, key) || 'ERROR: INVALID KEY OR DATA');
            }

            setResult(output);
            const executionTime = performance.now() - startTime;
            setStats(securityEvaluation.rate(selectedCipher === 'AES' ? 'AES-256' : selectedCipher));

            // Log to Firestore
            if (auth.currentUser) {
                await addDoc(collection(db, 'simulations'), {
                    userId: auth.currentUser.uid,
                    algorithm: selectedCipher,
                    type: mode,
                    plaintext: mode === 'encrypt' ? input : output,
                    ciphertext: mode === 'encrypt' ? output : input,
                    key: selectedCipher === 'RSA' ? 'RSA_KEY_PAIR' : key,
                    executionTime,
                    timestamp: new Date().toISOString()
                });
            }

        } catch (err) {
            setResult('CRITICAL ERROR DURING MODERN EXECUTION');
            console.error(err);
        } finally {
            setIsExecuting(false);
        }
    };

    const handleGenerateRSA = () => {
        setIsExecuting(true);
        setTimeout(() => {
            const keys = modern.rsa.generateKeys();
            setRsaKeys(keys);
            setRsaPublicKey(keys.publicKey);
            setRsaPrivateKey(keys.privateKey);
            setIsExecuting(false);
        }, 500);
    };

    return (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
            {/* Control Panel */}
            <div className="xl:col-span-4 space-y-8">
                <div className="bg-[#0e0e0e] p-8 border border-[#1a1a1a] rounded-xl flex flex-col gap-8 transition-all hover:border-[#1a1a1a]">
                    <div>
                        <h3 className="text-xl font-serif italic text-[#f0f0f0] mb-2 flex items-center gap-3">
                            <Lock className="w-5 h-5 text-[#00f0ff]" /> Modern Suite
                        </h3>
                        <p className="text-[9px] uppercase tracking-[0.2em] text-[#555] ml-8">Industrial Primitives</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        {(['AES', 'DES', '3DES', 'RSA'] as ModernCipherType[]).map((c) => (
                            <button
                                key={c}
                                onClick={() => { setSelectedCipher(c); setResult(''); }}
                                className={cn(
                                    "flex flex-col items-center justify-center p-6 rounded transition-all border group relative overflow-hidden",
                                    selectedCipher === c 
                                        ? "bg-[#111] text-[#00f0ff] border-[#00f0ff]/30 shadow-[0_0_15px_rgba(0,240,255,0.05)]" 
                                        : "bg-[#050505] text-[#555] border-[#1a1a1a] hover:border-[#333] hover:text-[#bbb]"
                                )}
                            >
                                <span className={cn("text-xl mb-3 group-hover:scale-110 transition-transform", selectedCipher === c ? "text-[#00f0ff]" : "text-[#555]")}>
                                    {c === 'AES' ? <ShieldCheck className="w-6 h-6" /> : <LockKeyhole className="w-6 h-6" />}
                                </span>
                                <span className="font-bold uppercase tracking-widest text-[9px]">{c}</span>
                                {selectedCipher === c && (
                                    <div className="absolute top-0 right-0 p-1">
                                        <div className="w-1 h-1 bg-[#00f0ff] rounded-full animate-pulse shadow-[0_0_5px_#00f0ff]"></div>
                                    </div>
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="bg-[#0a0a0a] p-8 rounded-xl border border-[#1a1a1a] text-white">
                    <h3 className="text-xl font-serif italic text-[#f0f0f0] mb-8 flex items-center gap-3">
                        <Key className="w-5 h-5 text-[#00f0ff]" /> Key Authority
                    </h3>
                    
                    {selectedCipher === 'RSA' ? (
                        <div className="space-y-6">
                            <button 
                                onClick={handleGenerateRSA}
                                disabled={isExecuting}
                                className="w-full py-3 bg-[#111] hover:bg-[#00f0ff]/10 text-[#00f0ff]/80 hover:text-[#00f0ff] rounded font-bold uppercase tracking-widest text-[9px] flex items-center justify-center gap-3 transition-all border border-[#00f0ff]/10"
                            >
                                <RefreshCw className={cn("w-3 h-3", isExecuting && "animate-spin")} />
                                Refresh RSA Vector
                            </button>
                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-[9px] font-bold text-[#555] uppercase tracking-widest">Public Key (Base64)</label>
                                    <textarea 
                                        value={rsaPublicKey}
                                        onChange={(e) => setRsaPublicKey(e.target.value)}
                                        className="w-full bg-[#050505] border border-[#1a1a1a] rounded p-3 text-[9px] font-mono h-24 focus:outline-none focus:border-[#00f0ff]/50 text-[#00f0ff]/70 custom-scrollbar"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[9px] font-bold text-[#555] uppercase tracking-widest">Private Key (Internal)</label>
                                    <textarea 
                                        value={rsaPrivateKey}
                                        onChange={(e) => setRsaPrivateKey(e.target.value)}
                                        className="w-full bg-[#050505] border border-[#1a1a1a] rounded p-3 text-[9px] font-mono h-24 focus:outline-none focus:border-[#00f0ff]/50 text-rose-400/70 custom-scrollbar"
                                    />
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            <div className="space-y-3">
                                <label className="text-[9px] font-bold text-[#555] uppercase tracking-widest">Entropy Input / Master Key</label>
                                <input 
                                    type="password" 
                                    value={key}
                                    onChange={(e) => setKey(e.target.value)}
                                    className="w-full bg-[#050505] border border-[#1a1a1a] rounded px-4 py-3 text-sm font-mono focus:outline-none focus:border-[#00f0ff]/50 text-[#00f0ff] tracking-tighter"
                                />
                            </div>
                            <div className="p-4 bg-[#050505]/50 border border-emerald-500/10 rounded italic">
                                <p className="text-[10px] font-mono text-[#444] leading-relaxed">
                                    {selectedCipher === 'AES' ? 'FIPS_197_COMPLIANT: Initializing 256-bit rounds...' : 'LEGACY_PRIMITIVE: Vulnerable to high-speed brute force.'}
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Workplace */}
            <div className="xl:col-span-8 flex flex-col gap-10">
                 <div className="bg-[#0e0e0e] p-10 border border-[#1a1a1a] rounded-xl flex-1 flex flex-col shadow-sm relative overflow-hidden">
                    <div className="flex justify-between items-center mb-10">
                         <div className="flex bg-[#050505] p-1 rounded border border-[#1a1a1a]">
                            <button 
                                onClick={() => setMode('encrypt')}
                                className={cn(
                                    "px-8 py-2 text-[10px] font-bold uppercase tracking-widest rounded transition-all",
                                    mode === 'encrypt' ? "bg-[#111] text-[#00f0ff] shadow-sm border border-[#00f0ff]/20" : "text-[#555] hover:text-[#bbb]"
                                )}
                            >Encryption Mode</button>
                            <button 
                                onClick={() => setMode('decrypt')}
                                className={cn(
                                    "px-8 py-2 text-[10px] font-bold uppercase tracking-widest rounded transition-all",
                                    mode === 'decrypt' ? "bg-[#111] text-[#00f0ff] shadow-sm border border-[#00f0ff]/20" : "text-[#555] hover:text-[#bbb]"
                                )}
                            >Decryption Mode</button>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-[#00f0ff] shadow-[0_0_10px_#00f0ff] animate-pulse"></div>
                            <span className="text-[9px] font-mono font-bold tracking-[0.2em] text-[#555] uppercase">Ready for IO</span>
                        </div>
                    </div>

                    <div className="space-y-8">
                        <textarea 
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder={mode === 'encrypt' ? "BUFFER_INPUT: Enter plaintext data..." : "BUFFER_INPUT: Enter encrypted stream..."}
                            className="w-full h-48 bg-[#050505] border border-[#1a1a1a] rounded-xl p-8 text-sm font-mono focus:outline-none focus:border-[#00f0ff]/30 transition-all text-[#bbb] custom-scrollbar"
                        />

                        <button 
                            disabled={!input || isExecuting}
                            onClick={handleExecute}
                            className="w-full py-4 bg-[#00f0ff] text-black font-black uppercase tracking-[0.3em] text-[10px] hover:bg-white active:scale-[0.99] transition-all shadow-xl shadow-[#00f0ff]/5 flex items-center justify-center gap-4 rounded"
                        >
                            {isExecuting ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Lock className="w-4 h-4" />}
                            Execute Cryptographic Transformation
                        </button>

                        <div className="relative group/output">
                            <div className="w-full min-h-[180px] bg-[#050505] text-[#00f0ff] p-10 rounded-xl font-mono text-sm break-all border border-[#1a1a1a] selection:bg-[#00f0ff] selection:text-black custom-scrollbar">
                                {result || <span className="opacity-20 italic font-sans text-xs tracking-wider">SECURE_OUTPUT_IDLE: Awaiting computation...</span>}
                            </div>
                            {result && (
                                <button 
                                    onClick={() => navigator.clipboard.writeText(result)}
                                    className="absolute bottom-6 right-6 p-2 text-[#555] hover:text-[#00f0ff] hover:bg-[#00f0ff]/5 rounded transition-all flex items-center gap-2 text-[9px] font-bold uppercase tracking-widest border border-transparent hover:border-[#00f0ff]/20"
                                >
                                    <Copy className="w-3 h-3" /> Copy
                                </button>
                            )}
                        </div>
                    </div>
                 </div>

                 {/* Security Assessment Component */}
                 {stats && (
                    <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl p-10 flex flex-col items-start gap-8"
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded bg-[#00f0ff]/5 border border-[#00f0ff]/10 flex items-center justify-center">
                                <Cpu className="w-5 h-5 text-[#00f0ff]" />
                            </div>
                            <div>
                                <h4 className="text-xl font-serif italic text-[#f0f0f0]">Primitive Integrity Evaluation</h4>
                                <p className="text-[9px] uppercase tracking-[0.2em] text-[#555]">Real-time Cryptographic Assessment</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 w-full">
                            {[
                                { label: 'Attack Resistance', value: stats.resistance, max: 10, color: 'bg-[#00f0ff]' },
                                { label: 'Computational Latency', value: stats.speed, max: 10, color: 'bg-emerald-500' },
                                { label: 'Structural Complexity', value: stats.complexity, max: 10, color: 'bg-rose-500' },
                                { label: 'Assurance Status', value: 'OPTIMAL', custom: true }
                            ].map((stat, i) => (
                                <div key={i} className="space-y-4">
                                    <p className="text-[9px] font-bold text-[#555] uppercase tracking-widest">{stat.label}</p>
                                    {stat.custom ? (
                                        <p className="text-xl font-black text-[#f0f0f0] italic tracking-tighter uppercase neon-text">Authenticated</p>
                                    ) : (
                                        <div className="flex flex-col gap-3">
                                            <div className="flex justify-between items-end">
                                                <span className="text-lg font-bold tabular-nums text-[#f0f0f0]">{stat.value}/10</span>
                                            </div>
                                            <div className="h-1 bg-[#1a1a1a] rounded-full overflow-hidden w-full">
                                                <div className={`h-full ${stat.color} rounded-full shadow-[0_0_10px_current]`} style={{ width: `${(stat.value / stat.max!) * 100}%` }} />
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </motion.div>
                 )}
            </div>
        </div>
    );
}
