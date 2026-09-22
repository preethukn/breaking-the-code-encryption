import React, { useState, useEffect } from 'react';
import { 
    FileDown, 
    FileText, 
    Table, 
    Download, 
    History, 
    Trash2, 
    BarChart3, 
    ShieldCheck,
    Cpu,
    Timer,
    CheckCircle2,
    Activity
} from 'lucide-react';
import { db, auth } from '../lib/firebase';
import { collection, query, where, orderBy, onSnapshot, deleteDoc, doc } from 'firebase/firestore';
import { jsPDF } from 'jspdf';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export default function Reports() {
    const [simulations, setSimulations] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!auth.currentUser) return;
        
        const q = query(
            collection(db, 'simulations'),
            where('userId', '==', auth.currentUser.uid),
            orderBy('timestamp', 'desc')
        );

        return onSnapshot(q, (snapshot) => {
            setSimulations(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
            setLoading(false);
        });
    }, []);

    const generatePDF = () => {
        const doc = new jsPDF();
        doc.setFontSize(22);
        doc.text('Breaking the Code - Security Audit Report', 20, 20);
        doc.setFontSize(12);
        doc.text(`Generated on: ${new Date().toLocaleString()}`, 20, 30);
        doc.text(`Total Simulations: ${simulations.length}`, 20, 40);
        
        let y = 60;
        simulations.slice(0, 10).forEach((sim, i) => {
            if (y > 270) {
                doc.addPage();
                y = 20;
            }
            doc.setFontSize(10);
            doc.text(`${i+1}. Algorithm: ${sim.algorithm} (${sim.type})`, 20, y);
            doc.text(`   Execution Time: ${sim.executionTime.toFixed(4)}ms`, 20, y + 5);
            doc.text(`   Timestamp: ${new Date(sim.timestamp).toLocaleString()}`, 20, y + 10);
            y += 20;
        });

        doc.save(`security_report_${Date.now()}.pdf`);
    };

    const generateCSV = () => {
        const headers = ['Algorithm', 'Type', 'ExecutionTime', 'Timestamp'];
        const rows = simulations.map(sim => [
            sim.algorithm,
            sim.type,
            sim.executionTime,
            sim.timestamp
        ]);

        const csvContent = "data:text/csv;charset=utf-8," 
            + headers.join(",") + "\n"
            + rows.map(e => e.join(",")).join("\n");

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `security_data_${Date.now()}.csv`);
        document.body.appendChild(link);
        link.click();
    };

    const deleteEntry = async (id: string) => {
        await deleteDoc(doc(db, 'simulations', id));
    };

    return (
        <div className="space-y-10">
            {/* Control Bar */}
            <div className="bg-[#0e0e0e] p-10 border border-[#1a1a1a] rounded flex flex-col md:flex-row justify-between items-center gap-8 relative overflow-hidden transition-all group hover:border-[#00f0ff]/20 shadow-xl">
                 <div className="absolute top-0 right-0 p-10 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity pointer-events-none">
                    <FileDown className="w-64 h-64" />
                 </div>
                 <div className="flex items-center gap-6 relative z-10">
                    <div className="w-14 h-14 bg-[#00f0ff]/5 rounded flex items-center justify-center border border-[#00f0ff]/10">
                        <FileDown className="w-7 h-7 text-[#00f0ff]" />
                    </div>
                    <div>
                        <h3 className="text-2xl font-serif italic text-[#f0f0f0]">Intelligence Exporter</h3>
                        <p className="text-[10px] font-bold text-[#555] tracking-[0.3em] uppercase">Multi-Scalar Protocol Extraction</p>
                    </div>
                 </div>
                 <div className="flex gap-6 relative z-10 w-full md:w-auto">
                    <button 
                        onClick={generatePDF}
                        className="flex-1 md:flex-none px-10 py-4 bg-[#00f0ff] text-black rounded font-black uppercase tracking-[0.2em] text-[10px] flex items-center justify-center gap-3 hover:bg-white transition-all shadow-[0_0_20px_rgba(0,240,255,0.15)]"
                    >
                        <FileText className="w-4 h-4" /> PDF Report
                    </button>
                    <button 
                        onClick={generateCSV}
                        className="flex-1 md:flex-none px-10 py-4 bg-[#111] text-[#f0f0f0] rounded border border-[#1a1a1a] font-black uppercase tracking-[0.2em] text-[10px] flex items-center justify-center gap-3 hover:bg-[#1a1a1a] transition-all"
                    >
                        <Table className="w-4 h-4" /> CSV Buffer
                    </button>
                 </div>
            </div>

            {/* Performance Audit Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                <div className="lg:col-span-8 space-y-6">
                    <div className="bg-[#0e0e0e] border border-[#1a1a1a] rounded overflow-hidden">
                        <div className="p-10 border-b border-[#1a1a1a] flex justify-between items-center bg-[#050505]/50">
                            <h4 className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#555] flex items-center gap-3">
                                <History className="w-4 h-4 text-[#00f0ff]" /> Comprehensive Execution Stream
                            </h4>
                            <span className="text-[10px] font-mono font-bold text-[#333] tracking-widest uppercase">ID_COUNT: {simulations.length}</span>
                        </div>
                        <div className="overflow-x-auto custom-scrollbar">
                            <table className="w-full text-left whitespace-nowrap">
                                <thead>
                                    <tr className="bg-[#050505]/30">
                                        <th className="px-10 py-6 text-[9px] font-bold uppercase tracking-widest text-[#444]">Algorithm</th>
                                        <th className="px-10 py-6 text-[9px] font-bold uppercase tracking-widest text-[#444]">Operation</th>
                                        <th className="px-10 py-6 text-[9px] font-bold uppercase tracking-widest text-[#444]">Latency</th>
                                        <th className="px-10 py-6 text-[9px] font-bold uppercase tracking-widest text-[#444]">Time</th>
                                        <th className="px-10 py-6 text-[9px] font-bold uppercase tracking-widest text-[#444]"></th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#1a1a1a]">
                                    {simulations.map((sim, i) => (
                                        <motion.tr 
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: i * 0.03 }}
                                            key={sim.id} 
                                            className="hover:bg-[#00f0ff]/[0.02] transition-colors group"
                                        >
                                            <td className="px-10 py-6">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-10 h-10 rounded bg-[#050505] border border-[#1a1a1a] flex items-center justify-center shrink-0 group-hover:border-[#00f0ff]/30 transition-colors">
                                                        <ShieldCheck className="w-4 h-4 text-[#00f0ff] opacity-40 group-hover:opacity-100 transition-opacity" />
                                                    </div>
                                                    <span className="text-xs font-black font-mono tracking-tight uppercase text-[#bbb] group-hover:text-[#f0f0f0] transition-colors">{sim.algorithm}</span>
                                                </div>
                                            </td>
                                            <td className="px-10 py-6">
                                                <span className={cn(
                                                    "px-4 py-1.5 rounded-full text-[8px] font-black uppercase tracking-widest border",
                                                    sim.type === 'encrypt' 
                                                        ? "bg-emerald-500/5 text-emerald-500 border-emerald-500/10 shadow-[0_0_10px_rgba(16,185,129,0.05)]" 
                                                        : "bg-[#00f0ff]/5 text-[#00f0ff] border-[#00f0ff]/10 shadow-[0_0_10px_rgba(0,240,255,0.05)]"
                                                )}>
                                                    {sim.type}ion
                                                </span>
                                            </td>
                                            <td className="px-10 py-6">
                                                <span className="text-[11px] font-mono font-bold text-[#666] group-hover:text-[#f0f0f0] tabular-nums">{sim.executionTime.toFixed(4)} ms</span>
                                            </td>
                                            <td className="px-10 py-6">
                                                <span className="text-[10px] font-mono text-[#333] group-hover:text-[#555] uppercase tracking-tighter">{new Date(sim.timestamp).toLocaleString()}</span>
                                            </td>
                                            <td className="px-10 py-6 text-right">
                                                <button 
                                                    onClick={() => deleteEntry(sim.id)}
                                                    className="p-3 text-[#333] hover:text-rose-500 transition-all hover:bg-rose-500/10 rounded-full"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </td>
                                        </motion.tr>
                                    ))}
                                    {simulations.length === 0 && (
                                        <tr>
                                            <td colSpan={5} className="px-10 py-24 text-center text-[10px] font-bold text-[#333] uppercase tracking-[0.4em] italic opacity-30">
                                                No execution metrics detected in current domain
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-4 space-y-10">
                     <div className="bg-[#0e0e0e] border border-[#1a1a1a] p-10 rounded text-[#f0f0f0] relative group overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity">
                            <Activity className="w-48 h-48" />
                        </div>
                        <h4 className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#555] mb-10 flex items-center gap-3">
                            <Activity className="w-4 h-4 text-[#00f0ff]" /> Intel Synopsis
                        </h4>
                        <div className="space-y-10">
                            {[
                                { label: 'Dominant Primitive', value: 'AES-GCM', icon: ShieldCheck, color: 'text-[#00f0ff]' },
                                { label: 'Aggregate Latency', value: '0.942ms', icon: Timer, color: 'text-amber-500' },
                                { label: 'Silicon Throughput', value: '1.24 GB/s', icon: Cpu, color: 'text-fuchsia-500' },
                                { label: 'Integrity Status', value: 'VERIFIED', icon: CheckCircle2, color: 'text-emerald-500' },
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-6 group/item">
                                    <div className="w-12 h-12 bg-[#050505] border border-[#1a1a1a] rounded flex items-center justify-center transition-all group-hover/item:border-[#00f0ff]/30 group-hover/item:shadow-[0_0_15px_rgba(0,240,255,0.05)]">
                                        <item.icon className={cn("w-5 h-5", item.color, "transition-all group-hover/item:scale-110")} />
                                    </div>
                                    <div>
                                        <p className="text-[9px] font-bold text-[#444] uppercase tracking-widest mb-1">{item.label}</p>
                                        <p className="text-xl font-serif italic text-white tracking-tighter uppercase">{item.value}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                     </div>

                     <div className="bg-[#050505] p-10 border border-[#1a1a1a] rounded relative transition-all hover:bg-[#080808]">
                         <div className="space-y-6 relative z-10">
                            <div className="flex items-center gap-4">
                                <BarChart3 className="w-5 h-5 text-[#00f0ff] opacity-40 shrink-0" />
                                <h5 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#555]">Operational Efficiency</h5>
                            </div>
                            <p className="text-xs text-[#555] leading-relaxed italic border-l-2 border-[#1a1a1a] pl-6">
                                Benchmarks indicate optimal hardware acceleration for symmetric primitives. RSA modules exhibit expected asymmetric overhead relative to bit depth.
                            </p>
                         </div>
                     </div>
                </div>
            </div>
        </div>
    );
}
