import React, { useState, useEffect, useRef } from 'react';
import { SimulationProps } from '../types';

// --- Simulation Components ---

// 1. Momentum & Collision (Weeks 1-2)
const MomentumSim: React.FC = () => {
  const [mass1, setMass1] = useState(2);
  const [vel1, setVel1] = useState(3);
  const [mass2, setMass2] = useState(2);
  const [vel2, setVel2] = useState(-2);
  const [isPlaying, setIsPlaying] = useState(false);
  const [time, setTime] = useState(0);

  // Positions
  const [p1, setP1] = useState(10); // Start position percent
  const [p2, setP2] = useState(90); // Start position percent

  const requestRef = useRef<number>();

  const animate = () => {
    setTime(prev => prev + 1);
    
    setP1(prev => {
        let next = prev + vel1 * 0.5;
        if (next > 90) next = 90;
        if (next < 0) next = 0;
        return next;
    });
    
    setP2(prev => {
        let next = prev + vel2 * 0.5;
        if (next > 90) next = 90;
        if (next < 0) next = 0;
        return next;
    });

    requestRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    // Collision Logic (Simplified 1D Elastic)
    if (Math.abs(p1 - p2) < 5) {
       const v1f = ((mass1 - mass2) * vel1 + 2 * mass2 * vel2) / (mass1 + mass2);
       const v2f = ((mass2 - mass1) * vel2 + 2 * mass1 * vel1) / (mass1 + mass2);
       setVel1(v1f);
       setVel2(v2f);
       // Separate them slightly to avoid sticking
       setP1(prev => prev - 1);
       setP2(prev => prev + 1);
    }
  }, [p1, p2, mass1, mass2, vel1, vel2]);

  useEffect(() => {
    if (isPlaying) {
      requestRef.current = requestAnimationFrame(animate);
    } else {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    }
    return () => { if (requestRef.current) cancelAnimationFrame(requestRef.current); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying]);

  const reset = () => {
    setIsPlaying(false);
    setP1(10);
    setP2(90);
    setVel1(3);
    setVel2(-2);
  };

  return (
    <div className="flex flex-col gap-6 p-6 bg-slate-800/50 rounded-xl border border-slate-700">
      <h3 className="text-xl font-bold text-cyan-300">Elastic Collision Simulator</h3>
      
      {/* Canvas Area */}
      <div className="relative w-full h-40 bg-slate-900 rounded-lg overflow-hidden border border-slate-600 shadow-inner">
        <div 
            className="absolute top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)] flex items-center justify-center text-xs font-bold"
            style={{ left: `${p1}%`, transition: 'none' }}
        >
            m1
        </div>
        <div 
            className="absolute top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.5)] flex items-center justify-center text-xs font-bold"
            style={{ left: `${p2}%`, transition: 'none' }}
        >
            m2
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3 bg-slate-800 p-4 rounded-lg">
            <h4 className="text-blue-400 font-semibold">Object 1 (Blue)</h4>
            <div>
                <label className="block text-xs text-slate-400">Mass (kg)</label>
                <input type="range" min="1" max="10" value={mass1} onChange={e => setMass1(Number(e.target.value))} className="w-full" />
                <span className="text-sm">{mass1} kg</span>
            </div>
            <div>
                <label className="block text-xs text-slate-400">Initial Velocity (m/s)</label>
                <input type="number" value={vel1} onChange={e => setVel1(Number(e.target.value))} className="w-full bg-slate-700 p-1 rounded border border-slate-600" />
            </div>
        </div>
        <div className="space-y-3 bg-slate-800 p-4 rounded-lg">
            <h4 className="text-red-400 font-semibold">Object 2 (Red)</h4>
            <div>
                <label className="block text-xs text-slate-400">Mass (kg)</label>
                <input type="range" min="1" max="10" value={mass2} onChange={e => setMass2(Number(e.target.value))} className="w-full" />
                <span className="text-sm">{mass2} kg</span>
            </div>
            <div>
                <label className="block text-xs text-slate-400">Initial Velocity (m/s)</label>
                <input type="number" value={vel2} onChange={e => setVel2(Number(e.target.value))} className="w-full bg-slate-700 p-1 rounded border border-slate-600" />
            </div>
        </div>
      </div>

      <div className="flex gap-4">
        <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className={`px-6 py-2 rounded-lg font-bold transition-colors ${isPlaying ? 'bg-amber-500 hover:bg-amber-600' : 'bg-green-500 hover:bg-green-600'}`}
        >
            {isPlaying ? 'Pause' : 'Start Simulation'}
        </button>
        <button 
            onClick={reset}
            className="px-6 py-2 rounded-lg bg-slate-600 hover:bg-slate-500 font-bold"
        >
            Reset
        </button>
      </div>
    </div>
  );
};

// 2. Energy - Pendulum (Weeks 3-4)
const EnergySim: React.FC = () => {
    const [length, setLength] = useState(200);
    const [angle, setAngle] = useState(Math.PI / 4);
    const [isPlaying, setIsPlaying] = useState(false);
    const timeRef = useRef(0);
    const requestRef = useRef<number>();
    
    // Constants
    const gravity = 0.5;
    
    const animate = () => {
        timeRef.current += 0.05;
        // Simple harmonic motion approx for small angles, simplified for viz
        // theta(t) = theta0 * cos(sqrt(g/L) * t)
        const omega = Math.sqrt(gravity * 1000 / length); // Scaling factor
        const currentAngle = (Math.PI / 4) * Math.cos(omega * timeRef.current);
        
        setAngle(currentAngle);
        requestRef.current = requestAnimationFrame(animate);
    };

    useEffect(() => {
        if (isPlaying) {
            requestRef.current = requestAnimationFrame(animate);
        } else {
            if(requestRef.current) cancelAnimationFrame(requestRef.current);
        }
        return () => { if(requestRef.current) cancelAnimationFrame(requestRef.current); };
    }, [isPlaying, length]);

    // Calculate PE and KE for display
    const h = length * (1 - Math.cos(angle));
    const pe = (9.8 * 1 * h).toFixed(1); // mgh, m=1
    // Total E is constant max PE
    const hMax = length * (1 - Math.cos(Math.PI/4));
    const totalE = (9.8 * 1 * hMax);
    const ke = (totalE - parseFloat(pe)).toFixed(1);

    const pivotX = 150;
    const pivotY = 20;
    const bobX = pivotX + length * Math.sin(angle);
    const bobY = pivotY + length * Math.cos(angle);

    return (
        <div className="flex flex-col md:flex-row gap-8 p-6 bg-slate-800/50 rounded-xl border border-slate-700">
            <div className="flex-1 flex flex-col items-center">
                <svg width="300" height="300" className="border border-slate-600 bg-slate-900 rounded-lg">
                    <line x1={pivotX} y1={pivotY} x2={bobX} y2={bobY} stroke="white" strokeWidth="2" />
                    <circle cx={pivotX} cy={pivotY} r="4" fill="white" />
                    <circle cx={bobX} cy={bobY} r="15" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />
                </svg>
            </div>
            
            <div className="flex-1 space-y-6">
                 <h3 className="text-xl font-bold text-yellow-300">Pendulum Energy</h3>
                 <div className="space-y-2">
                    <p className="flex justify-between text-slate-300">
                        <span>Potential Energy (PE):</span>
                        <span className="font-mono text-yellow-400">{pe} J</span>
                    </p>
                    <div className="w-full bg-slate-700 h-2 rounded-full overflow-hidden">
                        <div className="bg-yellow-500 h-full transition-all duration-75" style={{width: `${(parseFloat(pe)/totalE)*100}%`}}></div>
                    </div>
                    
                    <p className="flex justify-between text-slate-300 pt-2">
                        <span>Kinetic Energy (KE):</span>
                        <span className="font-mono text-green-400">{ke} J</span>
                    </p>
                    <div className="w-full bg-slate-700 h-2 rounded-full overflow-hidden">
                         <div className="bg-green-500 h-full transition-all duration-75" style={{width: `${(parseFloat(ke)/totalE)*100}%`}}></div>
                    </div>
                 </div>

                 <div className="pt-4">
                    <label className="block text-sm text-slate-400 mb-2">String Length</label>
                    <input 
                        type="range" min="100" max="250" 
                        value={length} onChange={e => setLength(Number(e.target.value))} 
                        className="w-full accent-yellow-500"
                    />
                 </div>

                 <button 
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="w-full py-2 bg-slate-600 hover:bg-slate-500 rounded-lg font-bold"
                 >
                    {isPlaying ? 'Stop' : 'Swing'}
                 </button>
            </div>
        </div>
    );
};

// Particle Component for reuse
const Particle: React.FC<{ speed: number }> = ({ speed }) => {
    const [pos, setPos] = useState({ x: Math.random() * 100, y: Math.random() * 100 });
    const [vec, setVec] = useState({ x: (Math.random() - 0.5) * speed, y: (Math.random() - 0.5) * speed });

    useEffect(() => {
        const interval = setInterval(() => {
            setPos(prev => {
                let nextX = prev.x + vec.x * speed * 5;
                let nextY = prev.y + vec.y * speed * 5;
                
                if (nextX > 100) nextX = 0; if (nextX < 0) nextX = 100;
                if (nextY > 100) nextY = 0; if (nextY < 0) nextY = 100;
                
                return { x: nextX, y: nextY };
            });
        }, 50);
        return () => clearInterval(interval);
    }, [vec, speed]);

    return (
        <div 
            className="absolute w-2 h-2 bg-cyan-400 rounded-full opacity-60"
            style={{ left: `${pos.x}%`, top: `${pos.y}%`, transition: 'all 0.05s linear' }}
        />
    );
};

// 3. Heat - Temp Conversion (Weeks 5-8)
const HeatSim: React.FC = () => {
    const [celsius, setCelsius] = useState(0);

    const kelvin = celsius + 273.15;
    const fahrenheit = (celsius * 9/5) + 32;

    // Molecular motion speed simulation based on temp
    const speed = 0.5 + (celsius + 273) / 1000; 

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 bg-slate-800/50 rounded-xl border border-slate-700">
            <div className="space-y-6">
                <h3 className="text-xl font-bold text-red-300">Temperature Scales</h3>
                <div className="space-y-4">
                    <div className="bg-slate-700 p-4 rounded-lg border-l-4 border-blue-500">
                        <label className="block text-xs uppercase text-slate-400 font-bold mb-1">Celsius (°C)</label>
                        <input 
                            type="number" 
                            value={celsius} 
                            onChange={e => setCelsius(Number(e.target.value))}
                            className="w-full bg-transparent text-2xl font-mono focus:outline-none"
                        />
                        <input 
                            type="range" min="-273" max="100" 
                            value={celsius} onChange={e => setCelsius(Number(e.target.value))}
                            className="w-full mt-2"
                        />
                    </div>
                    <div className="bg-slate-700 p-4 rounded-lg border-l-4 border-red-500">
                         <label className="block text-xs uppercase text-slate-400 font-bold mb-1">Fahrenheit (°F)</label>
                         <div className="text-2xl font-mono">{fahrenheit.toFixed(2)}</div>
                    </div>
                    <div className="bg-slate-700 p-4 rounded-lg border-l-4 border-purple-500">
                         <label className="block text-xs uppercase text-slate-400 font-bold mb-1">Kelvin (K)</label>
                         <div className="text-2xl font-mono">{kelvin.toFixed(2)}</div>
                    </div>
                </div>
            </div>
            
            <div className="flex flex-col gap-4">
                <h4 className="text-sm font-semibold text-slate-400">Molecular Motion Visualization</h4>
                <div className="flex-1 bg-slate-900 rounded-lg border border-slate-600 relative overflow-hidden min-h-[200px]">
                    {/* Simulated Particles */}
                    {Array.from({length: 20}).map((_, i) => (
                        <Particle key={i} speed={speed} />
                    ))}
                    <div className="absolute bottom-2 right-2 text-xs text-slate-500">
                        Higher Temp = Faster Motion
                    </div>
                </div>
            </div>
        </div>
    );
};

// 4. Gas Laws (Weeks 9-10)
const GasSim: React.FC = () => {
    const [pressure, setPressure] = useState(1); // atm
    // Boyle's Law: PV = k. Let k = 10. So V = 10/P
    const k = 10;
    const volume = k / pressure; 

    return (
        <div className="flex flex-col md:flex-row gap-8 p-6 bg-slate-800/50 rounded-xl border border-slate-700">
            <div className="flex-1 flex flex-col items-center justify-end relative h-64 bg-slate-900 border border-slate-600 rounded-lg p-4">
                {/* Piston Container */}
                <div className="w-32 border-x-2 border-b-2 border-slate-400 relative transition-all duration-300" style={{height: '200px'}}>
                    {/* Gas Particles */}
                    <div className="absolute inset-0 overflow-hidden">
                         {Array.from({length: 15}).map((_, i) => (
                             <Particle key={i} speed={pressure * 0.8} />
                         ))}
                    </div>
                    {/* Piston Head */}
                    <div 
                        className="absolute w-full h-4 bg-slate-500 border-b border-slate-300 transition-all duration-500 ease-out z-10"
                        style={{ bottom: `${Math.min(volume * 20, 190)}px` }}
                    >
                        {/* Weight Stack based on Pressure */}
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 flex flex-col items-center">
                            {Array.from({length: Math.floor(pressure)}).map((_,i) => (
                                <div key={i} className="w-16 h-4 bg-yellow-600 border border-yellow-700 mb-0.5 rounded-sm"></div>
                            ))}
                            <div className="w-2 h-10 bg-slate-400"></div>
                        </div>
                    </div>
                </div>
                <p className="mt-4 text-slate-400 text-sm">Volume changes inversely to Pressure (Boyle's Law)</p>
            </div>

            <div className="flex-1 space-y-6 flex flex-col justify-center">
                <h3 className="text-xl font-bold text-green-300">Boyle's Law Simulator</h3>
                <div className="bg-slate-700 p-4 rounded-lg">
                    <label className="block text-sm text-slate-300 mb-2">Pressure (atm)</label>
                    <input 
                        type="range" min="0.5" max="5" step="0.1"
                        value={pressure} onChange={e => setPressure(Number(e.target.value))}
                        className="w-full accent-green-500"
                    />
                    <div className="flex justify-between mt-2 font-mono">
                        <span>Low</span>
                        <span className="text-xl font-bold text-white">{pressure} atm</span>
                        <span>High</span>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="bg-slate-700/50 p-3 rounded">
                        <div className="text-xs text-slate-400">Volume (Arbitrary Units)</div>
                        <div className="text-xl font-mono text-green-400">{volume.toFixed(2)}</div>
                    </div>
                     <div className="bg-slate-700/50 p-3 rounded">
                        <div className="text-xs text-slate-400">Constant (k = P×V)</div>
                        <div className="text-xl font-mono text-slate-300">{(pressure * volume).toFixed(0)}</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Main Simulation Router
const SimulationView: React.FC<SimulationProps> = ({ topic }) => {
    switch (topic.category) {
        case 'Momentum': return <MomentumSim />;
        case 'Energy': return <EnergySim />;
        case 'Heat': return <HeatSim />;
        case 'Gas': return <GasSim />;
        default: return (
            <div className="text-center p-10 text-slate-500">
                <p className="text-lg">Select a specific topic to view its simulation.</p>
                <p className="text-sm mt-2">Simulations available for Momentum, Energy, Heat, and Gas Laws.</p>
            </div>
        );
    }
};

export default SimulationView;