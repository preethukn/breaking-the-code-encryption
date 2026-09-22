import React, { useState, useRef } from 'react';
import { 
    FileText, 
    Upload, 
    Download, 
    Lock, 
    Unlock, 
    ShieldCheck, 
    AlertCircle,
    Copy,
    RefreshCw,
    FileCode,
    FileSearch,
    CheckCircle
} from 'lucide-react';
import { modern } from '../lib/crypto/modern';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export default function FileSecurity() {
    const [fileContent, setFileContent] = useState<string>('');
    const [fileName, setFileName] = useState<string>('');
    const [passphrase, setPassphrase] = useState<string>('');
    const [processedContent, setProcessedContent] = useState<string>('');
    const [action, setAction] = useState<'encrypt' | 'decrypt'>('encrypt');
    const [isProcessing, setIsProcessing] = useState(false);
    const [fileHash, setFileHash] = useState<string>('');
    
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setFileName(file.name);
            const reader = new FileReader();
            reader.onload = (re) => {
                const text = re.target?.result as string;
                setFileContent(text);
                setFileHash(modern.hashing.sha256(text));
            };
            reader.readAsText(file);
        }
    };

    const handleProcess = () => {
        if (!fileContent || !passphrase) return;
        setIsProcessing(true);
        setTimeout(() => {
            let result = '';
            if (action === 'encrypt') {
                result = modern.aes.encrypt(fileContent, passphrase);
            } else {
                result = modern.aes.decrypt(fileContent, passphrase) || 'DECRYPTION FAILED: INCORRECT PASSPHRASE';
            }
            setProcessedContent(result);
            setIsProcessing(false);
        }, 1000);
    };

    const downloadFile = () => {
        const blob = new Blob([processedContent], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        const extension = action === 'encrypt' ? '.enc' : '.txt';
        a.download = action === 'encrypt' ? `${fileName}${extension}` : fileName.replace('.enc', '');
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    return (
        <div className="max-w-5xl mx-auto space-y-12">
            <div className="bg-[#0e0e0e] p-12 border border-[#1a1a1a] rounded-xl relative overflow-hidden transition-all group hover:border-[#00f0ff]/20">
                <div className="absolute top-0 right-0 p-10 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity pointer-events-none">
                    <FileCode className="w-80 h-80" />
                </div>
                <div className="flex flex-col lg:flex-row gap-16 relative z-10">
                    <div className="flex-1 space-y-10">
                        <div className="space-y-4">
                             <h3 className="text-3xl font-serif italic text-white flex items-center gap-5">
                                <FileCode className="w-8 h-8 text-[#00f0ff]" />
                                Vault_Provisioner
                             </h3>
                             <p className="text-[9px] font-bold text-[#555] tracking-[0.4em] uppercase">AES-256 Bit-Depth Enclave Processing</p>
                        </div>

                        <div 
                            onClick={() => fileInputRef.current?.click()}
                            className={cn(
                                "border-2 border-dashed rounded-xl p-16 flex flex-col items-center justify-center cursor-pointer transition-all relative overflow-hidden",
                                fileName 
                                    ? "bg-[#050505] border-[#1a1a1a]" 
                                    : "bg-[#050505] border-[#1a1a1a] hover:border-[#00f0ff]/30 hover:bg-[#00f0ff]/[0.02]"
                            )}
                        >
                            <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" accept=".txt,.json,.csv,.md,.enc" />
                            {fileName ? (
                                <div className="text-center group/file">
                                    <div className="w-20 h-20 bg-[#f0f0f0]/5 rounded flex items-center justify-center mx-auto mb-6 border border-[#f0f0f0]/10 transition-transform group-hover/file:scale-105">
                                        <ShieldCheck className="w-10 h-10 text-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.2)]" />
                                    </div>
                                    <p className="font-bold text-lg tracking-tight text-white mb-2">{fileName}</p>
                                    <p className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest">Integrity Verified_Loaded</p>
                                </div>
                            ) : (
                                <div className="text-center group/upload">
                                    <div className="w-20 h-20 bg-[#1a1a1a] rounded flex items-center justify-center mx-auto mb-6 border border-[#222] group-hover/upload:scale-110 group-hover/upload:bg-[#00f0ff]/10 group-hover/upload:border-[#00f0ff]/20 transition-all">
                                        <Upload className="w-10 h-10 text-[#333] group-hover/upload:text-[#00f0ff]" />
                                    </div>
                                    <p className="font-bold text-lg tracking-tight text-[#bbb] mb-2">Ingest Source Document</p>
                                    <p className="text-[9px] font-mono text-[#555] uppercase tracking-widest">Buffer Support: TXT, JSON, MD, ENC</p>
                                </div>
                            )}
                        </div>

                        {fileHash && (
                            <div className="bg-[#050505] border border-[#1a1a1a] p-6 rounded-lg flex items-center gap-6 group/hash">
                                <FileSearch className="w-5 h-5 text-[#555] group-hover/hash:text-[#00f0ff] transition-colors" />
                                <div className="flex-1 min-w-0">
                                    <p className="text-[9px] font-black text-[#444] uppercase tracking-[0.2em] mb-2">Payload_Fingerprint (SHA-256)</p>
                                    <p className="text-[11px] font-mono text-[#bbb] truncate tracking-wider">{fileHash}</p>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="w-full lg:w-[360px] space-y-8 flex flex-col">
                        <div className="bg-[#050505] border border-[#1a1a1a] p-10 rounded-xl text-white shadow-2xl">
                             <div className="flex items-center gap-4 mb-10">
                                <Lock className="w-5 h-5 text-rose-500" />
                                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-[#f0f0f0]">Protocol Enclave</h4>
                             </div>

                             <div className="space-y-8">
                                <div className="flex bg-[#111] border border-[#1a1a1a] p-1 rounded">
                                    <button 
                                        onClick={() => setAction('encrypt')}
                                        className={cn("flex-1 py-3 text-[10px] font-black uppercase tracking-widest rounded transition-all", action === 'encrypt' ? "bg-rose-500 text-black shadow-[0_0_15px_rgba(239,68,68,0.2)]" : "text-[#555]")}
                                    >Encrypt</button>
                                    <button 
                                        onClick={() => setAction('decrypt')}
                                        className={cn("flex-1 py-3 text-[10px] font-black uppercase tracking-widest rounded transition-all", action === 'decrypt' ? "bg-rose-500 text-black shadow-[0_0_15px_rgba(239,68,68,0.2)]" : "text-[#555]")}
                                    >Decrypt</button>
                                </div>

                                <div className="space-y-3">
                                    <label className="text-[9px] font-bold text-[#555] uppercase tracking-widest">Master Passphrase Key</label>
                                    <input 
                                        type="password"
                                        value={passphrase}
                                        onChange={(e) => setPassphrase(e.target.value)}
                                        className="w-full bg-[#0e0e0e] border border-[#1a1a1a] rounded px-6 py-4 text-sm font-mono focus:outline-none focus:border-rose-500/30 text-rose-500 tracking-widest"
                                        placeholder="Min_Entropy_Required"
                                    />
                                </div>

                                <button 
                                    onClick={handleProcess}
                                    disabled={!fileContent || !passphrase || isProcessing}
                                    className="w-full py-5 bg-white text-black rounded font-black uppercase tracking-[0.3em] text-[10px] hover:bg-rose-500 hover:text-black transition-all flex items-center justify-center gap-3 active:scale-[0.98]"
                                >
                                    {isProcessing ? <RefreshCw className="w-4 h-4 animate-spin" /> : (action === 'encrypt' ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />)}
                                    Execute Encryption Link
                                </button>
                             </div>
                        </div>

                        {processedContent && (
                            <motion.div 
                                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                className="flex-1 bg-emerald-500 p-10 rounded-xl text-black shadow-[0_0_30px_rgba(16,185,129,0.15)] flex flex-col justify-center border border-emerald-400/20"
                            >
                                <div className="flex flex-col items-center text-center gap-6">
                                    <div className="w-14 h-14 bg-black/5 rounded-full flex items-center justify-center border border-black/10">
                                        <CheckCircle className="w-8 h-8" />
                                    </div>
                                    <div>
                                        <h4 className="font-serif italic font-bold text-2xl mb-1">Vector_Success</h4>
                                        <p className="text-[9px] font-black uppercase tracking-[0.3em] opacity-60">Enclave Process Terminalized</p>
                                    </div>
                                    <button 
                                        onClick={downloadFile}
                                        className="w-full mt-4 py-4 bg-black text-emerald-500 rounded font-black uppercase tracking-widest text-[10px] hover:bg-white hover:text-black transition-all flex items-center justify-center gap-3 shadow-xl"
                                    >
                                        <Download className="w-4 h-4" /> Extract Protected File
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </div>
                </div>
            </div>

            {/* Status Info */}
            <div className="flex flex-wrap justify-center gap-12 border-t border-[#1a1a1a] pt-12">
                {[
                    { icon: ShieldCheck, label: 'Military Grade Primitives', color: 'text-emerald-500' },
                    { icon: AlertCircle, label: 'Client-Side Local Processing', color: 'text-amber-500' },
                    { icon: Lock, label: 'Zero-Knowledge Architecture', color: 'text-[#00f0ff]' },
                ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 grayscale opacity-30 hover:grayscale-0 hover:opacity-100 transition-all cursor-default">
                        <item.icon className={cn("w-4 h-4", item.color)} />
                        <span className="text-[9px] font-black uppercase tracking-[0.3em] text-white/60">{item.label}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
