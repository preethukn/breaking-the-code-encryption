import React from 'react';
import { 
    LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell 
} from 'recharts';
import { 
    Activity, 
    ShieldCheck, 
    ShieldAlert, 
    Clock, 
    Zap, 
    Key,
    Cpu,
    MemoryStick
} from 'lucide-react';
import { motion } from 'motion/react';

const speedData = [
    { name: 'Caesar', speed: 0.01, unit: 'ms' },
    { name: 'Vigenere', speed: 0.05, unit: 'ms' },
    { name: 'DES', speed: 1.2, unit: 'ms' },
    { name: '3DES', speed: 3.5, unit: 'ms' },
    { name: 'AES-128', speed: 0.8, unit: 'ms' },
    { name: 'AES-256', speed: 1.1, unit: 'ms' },
    { name: 'RSA-2048', speed: 45.0, unit: 'ms' },
];

const successRateData = [
    { name: 'Brute Force', success: 85, fill: '#ef4444' },
    { name: 'Freq Analysis', success: 92, fill: '#f97316' },
    { name: 'Known Plaintext', success: 75, fill: '#3b82f6' },
    { name: 'Ciphertext Only', success: 40, fill: '#8b5cf6' },
    { name: 'MITM', success: 15, fill: '#06b6d4' },
];

const securityLevelData = [
    { bits: 128, security: 100, label: 'AES-128' },
    { bits: 192, security: 150, label: 'AES-192' },
    { bits: 256, security: 200, label: 'AES-256' },
    { bits: 1024, security: 80, label: 'RSA-1024' },
    { bits: 2048, security: 120, label: 'RSA-2048' },
    { bits: 4096, security: 180, label: 'RSA-4096' },
];

export default function Dashboard() {
    return (
        <div className="space-y-10">
            {/* Header Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'SIMULATIONS RUN', value: '1,284', icon: Activity, color: 'text-[#00f0ff]' },
                    { label: 'ATTACKS BLOCKED', value: '98.2%', icon: ShieldCheck, color: 'text-emerald-500' },
                    { label: 'VULNERABILITIES', value: '12', icon: ShieldAlert, color: 'text-rose-500' },
                    { label: 'AVG EXEC TIME', value: '2.4ms', icon: Clock, color: 'text-amber-500' },
                ].map((stat, i) => (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        key={stat.label}
                        className="bg-[#0e0e0e] p-8 border border-[#1a1a1a] rounded-xl shadow-2xl hover:border-[#00f0ff]/30 transition-all group relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 p-2 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity">
                            <stat.icon className="w-24 h-24" />
                        </div>
                        <div className="flex justify-between items-start mb-6">
                            <div className={`w-10 h-10 ${stat.color} bg-white/5 rounded flex items-center justify-center border border-white/5 group-hover:border-[#00f0ff]/20 transition-all`}>
                                <stat.icon className="w-5 h-5" />
                            </div>
                            <span className="text-[9px] font-mono font-bold tracking-[0.2em] text-[#333] uppercase">ENV_CORE</span>
                        </div>
                        <h3 className="text-4xl font-serif italic font-bold tracking-tight mb-2 text-[#f0f0f0]">{stat.value}</h3>
                        <p className="text-[10px] font-bold tracking-[0.3em] text-[#555] uppercase">{stat.label}</p>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Speed Comparison */}
                <div className="lg:col-span-2 bg-[#0e0e0e] p-8 border border-[#1a1a1a] rounded-xl relative overflow-hidden">
                    <div className="flex justify-between items-center mb-10">
                        <div>
                            <h3 className="text-xl font-serif italic text-[#f0f0f0] flex items-center gap-3">
                                <Zap className="w-5 h-5 text-[#00f0ff]" /> 
                                Performance Benchmarks
                            </h3>
                            <p className="text-[9px] uppercase tracking-[0.2em] text-[#555] mt-1 ml-8">Hardware Accelerated Primitives</p>
                        </div>
                        <div className="flex items-center gap-4 text-[9px] font-mono font-bold text-[#333] uppercase">
                             <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-[#00f0ff]/20 border border-[#00f0ff]"></div>
                                <span>Latency (ms)</span>
                             </div>
                        </div>
                    </div>
                    <div className="h-[350px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={speedData}>
                                <defs>
                                    <linearGradient id="colorSpeed" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#00f0ff" stopOpacity={0.1}/>
                                        <stop offset="95%" stopColor="#00f0ff" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1a1a1a" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 9, fontWeight: 700, fill: '#444' }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 9, fontWeight: 700, fill: '#444' }} />
                                <Tooltip 
                                    contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #1a1a1a', borderRadius: '4px', fontSize: '11px', color: '#f0f0f0' }}
                                    itemStyle={{ color: '#00f0ff' }}
                                    cursor={{ stroke: '#00f0ff', strokeWidth: 1, strokeDasharray: '3 3' }}
                                />
                                <Area type="monotone" dataKey="speed" stroke="#00f0ff" strokeWidth={2} fillOpacity={1} fill="url(#colorSpeed)" animationDuration={1500} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Resource Usage */}
                <div className="bg-[#0a0a0a] border border-[#1a1a1a] p-8 rounded-xl text-white relative">
                    <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                        <Cpu className="w-32 h-32 text-[#00f0ff]" />
                    </div>
                    <h3 className="text-xl font-serif italic text-[#f0f0f0] mb-10 flex items-center gap-3 relative z-10">
                        <Cpu className="w-5 h-5 text-[#00f0ff]" /> System Analytics
                    </h3>
                    <div className="space-y-10 relative z-10 transition-all">
                        <div className="space-y-4">
                            <div className="flex justify-between text-[10px] font-bold tracking-[0.2em] text-[#555] uppercase">
                                <span>Compute Load</span>
                                <span className="text-[#00f0ff]">24.8%</span>
                            </div>
                            <div className="h-1 bg-[#1a1a1a] rounded-full overflow-hidden">
                                <motion.div 
                                    initial={{ width: 0 }}
                                    animate={{ width: '24%' }}
                                    transition={{ duration: 1, ease: "easeOut" }}
                                    className="h-full bg-[#00f0ff] shadow-[0_0_10px_#00f0ff]"
                                />
                            </div>
                        </div>
                        <div className="space-y-4">
                            <div className="flex justify-between text-[10px] font-bold tracking-[0.2em] text-[#555] uppercase">
                                <span>Memory Access</span>
                                <span className="text-purple-400">1.2 GB</span>
                            </div>
                            <div className="h-1 bg-[#1a1a1a] rounded-full overflow-hidden">
                                <motion.div 
                                    initial={{ width: 0 }}
                                    animate={{ width: '42%' }}
                                    transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                                    className="h-full bg-purple-400"
                                />
                            </div>
                        </div>
                        <div className="pt-10 border-t border-[#1a1a1a] space-y-6">
                            <div className="flex items-center gap-4 group">
                                <div className="w-8 h-8 bg-white/5 rounded flex items-center justify-center text-[#555] group-hover:text-[#00f0ff] transition-colors">
                                    <Key className="w-4 h-4" />
                                </div>
                                <div>
                                    <p className="text-[9px] uppercase tracking-widest text-[#333]">Entropy Pool</p>
                                    <p className="text-xs font-mono text-[#bbb]">2048 BITS_CHACHA</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 group">
                                <div className="w-8 h-8 bg-white/5 rounded flex items-center justify-center text-[#555] group-hover:text-emerald-500 transition-colors">
                                    <ShieldCheck className="w-4 h-4" />
                                </div>
                                <div>
                                    <p className="text-[9px] uppercase tracking-widest text-[#333]">Security Protocol</p>
                                    <p className="text-xs font-mono text-emerald-500 uppercase font-black tracking-tighter">Secure Zone Active</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Attack Success Statistics */}
                <div className="bg-[#0e0e0e] p-8 border border-[#1a1a1a] rounded-xl">
                    <h3 className="text-xl font-serif italic text-[#f0f0f0] mb-10">Threat Landscape Analysis</h3>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={successRateData} layout="vertical">
                                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#1a1a1a" />
                                <XAxis type="number" hide />
                                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 9, fontWeight: 700, fill: '#555' }} width={100} />
                                <Tooltip 
                                    cursor={{ fill: 'rgba(255,255,255,0.02)' }}
                                    contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #1a1a1a', borderRadius: '4px', fontSize: '11px' }}
                                />
                                <Bar dataKey="success" radius={[0, 2, 2, 0]} barSize={12}>
                                    {successRateData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.fill} fillOpacity={0.6} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Security Scale */}
                <div className="bg-[#0e0e0e] p-8 border border-[#1a1a1a] rounded-xl flex flex-col justify-between">
                    <div>
                        <h3 className="text-xl font-serif italic text-[#f0f0f0] mb-10">Scalability of Key Resistance</h3>
                        <div className="h-[250px]">
                             <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={securityLevelData}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1a1a1a" />
                                    <XAxis dataKey="bits" axisLine={false} tickLine={false} tick={{ fontSize: 9, fontWeight: 700, fill: '#444' }} label={{ value: 'Key Bits', position: 'insideBottom', offset: -5, fontSize: 9, fontWeight: 700, fill: '#444' }} />
                                    <YAxis hide />
                                    <Tooltip 
                                        contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #1a1a1a', borderRadius: '4px', fontSize: '11px' }}
                                    />
                                    <Area type="stepAfter" dataKey="security" stroke="#00f0ff" strokeWidth={2} fillOpacity={0.05} fill="#00f0ff" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                    <div className="mt-6 flex justify-around text-[9px] font-mono font-bold tracking-[0.2em] text-[#333] flex-wrap gap-2 uppercase">
                        {securityLevelData.map(d => (
                            <span key={d.label} className="hover:text-[#00f0ff] transition-colors cursor-default">{d.label}</span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

const cn = (...classes: any[]) => classes.filter(Boolean).join(' ');
