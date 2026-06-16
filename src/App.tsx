/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { SimulationType, Particle, SimulationStats } from './types';
import { createSnowflake, createBalloon, generateId } from './utils/particleGenerator';
import { ParticleRenderer } from './components/ParticleRenderer';
import { Snowflake, Timer, Sliders, BarChart3, RotateCcw, AlertCircle, Wind, Layers3 } from 'lucide-react';

export default function App() {
  // Main particle rendering collection
  const [particles, setParticles] = useState<Particle[]>([]);
  
  // Simulation activity controls
  const [activeType, setActiveType] = useState<SimulationType>(null);
  const [timeLeft, setTimeLeft] = useState<number>(0);
  
  // Slider adjustable parameters
  const [density, setDensity] = useState<'sparse' | 'standard' | 'rich'>('standard');
  const [windForce, setWindForce] = useState<'static' | 'gentle' | 'moderate' | 'gale'>('gentle');
  
  // Historical telemetry statistics
  const [stats, setStats] = useState<SimulationStats>({
    totalSnowflakesTriggered: 0,
    totalBalloonsTriggered: 0,
    totalEventsTriggered: 0,
  });

  // Timers references
  const spawnIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const countdownIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Stop active simulation and clean up timers
  const stopSimulation = () => {
    if (spawnIntervalRef.current) {
      clearInterval(spawnIntervalRef.current);
      spawnIntervalRef.current = null;
    }
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
      countdownIntervalRef.current = null;
    }
  };

  // Clean up timers on component unmount
  useEffect(() => {
    return () => {
      stopSimulation();
    };
  }, []);

  // Periodic gardener to safely garbage collect expired particles from RAM/React tree
  useEffect(() => {
    const gardener = setInterval(() => {
      const now = Date.now();
      setParticles(prev =>
        prev.filter(p => {
          // A particle is expired if its current lifetime exceeds its delay + duration (plus 1s safety buffer)
          const totalDurationMs = (p.duration + p.delay + 1) * 1000;
          return now - p.spawnedAt <= totalDurationMs;
        })
      );
    }, 1000);

    return () => {
      clearInterval(gardener);
    };
  }, []);

  /**
   * Translates current state selection into precise particle attributes
   */
  const customParticleAdjuster = (p: Particle): Particle => {
    // 1. Wind Force (Drift) modification
    let driftMultiplier = 1;
    switch (windForce) {
      case 'static':
        driftMultiplier = 0.05;
        break;
      case 'gentle':
        driftMultiplier = 0.6;
        break;
      case 'moderate':
        driftMultiplier = 1.2;
        break;
      case 'gale':
        driftMultiplier = 2.4;
        break;
    }
    
    return {
      ...p,
      driftX: p.driftX * driftMultiplier,
    };
  };

  /**
   * Action handler: Snowflake trigger
   */
  const handleSnowflakesTrigger = () => {
    // Stop any current interval
    stopSimulation();
    
    // Clear the current active collection for high visual feedback
    setParticles([]);
    setActiveType('snowflakes');
    setTimeLeft(5.0);

    // Initial instant burst of snowflakes for immediate satisfy rate
    const initialBurstCount = density === 'sparse' ? 6 : density === 'standard' ? 12 : 20;
    const initialSnowflakes: Particle[] = [];
    for (let i = 0; i < initialBurstCount; i++) {
      initialSnowflakes.push(customParticleAdjuster(createSnowflake()));
    }
    setParticles(initialSnowflakes);

    setStats(prev => ({
      totalSnowflakesTriggered: prev.totalSnowflakesTriggered + initialBurstCount,
      totalBalloonsTriggered: prev.totalBalloonsTriggered,
      totalEventsTriggered: prev.totalEventsTriggered + 1,
    }));

    // Start continuous spawn during the 5s window
    const spawnDelay = density === 'sparse' ? 170 : density === 'standard' ? 95 : 55;
    
    spawnIntervalRef.current = setInterval(() => {
      const p = customParticleAdjuster(createSnowflake());
      setParticles(prev => [...prev, p]);
      setStats(prev => ({
        ...prev,
        totalSnowflakesTriggered: prev.totalSnowflakesTriggered + 1,
      }));
    }, spawnDelay);

    // High fidelity countdown updates
    const timerStart = Date.now();
    const TIMEOUT_DURATION = 5000; // 5000ms = 5 seconds

    countdownIntervalRef.current = setInterval(() => {
      const elapsed = Date.now() - timerStart;
      const remainingSeconds = Math.max(0, (TIMEOUT_DURATION - elapsed) / 1000);
      setTimeLeft(remainingSeconds);

      if (remainingSeconds <= 0) {
        // 5 seconds completed! Stop spawning new particles.
        if (spawnIntervalRef.current) {
          clearInterval(spawnIntervalRef.current);
          spawnIntervalRef.current = null;
        }
        if (countdownIntervalRef.current) {
          clearInterval(countdownIntervalRef.current);
          countdownIntervalRef.current = null;
        }
        setActiveType(null);
      }
    }, 40);
  };

  /**
   * Action handler: Balloons trigger
   */
  const handleBalloonsTrigger = () => {
    // Stop any current interval
    stopSimulation();

    // Clear current board for high crisp feedback
    setParticles([]);
    setActiveType('balloons');
    setTimeLeft(5.0);

    // Initial instant burst of balloons
    const initialBurstCount = density === 'sparse' ? 5 : density === 'standard' ? 10 : 16;
    const initialBalloons: Particle[] = [];
    for (let i = 0; i < initialBurstCount; i++) {
      initialBalloons.push(customParticleAdjuster(createBalloon()));
    }
    setParticles(initialBalloons);

    setStats(prev => ({
      totalSnowflakesTriggered: prev.totalSnowflakesTriggered,
      totalBalloonsTriggered: prev.totalBalloonsTriggered + initialBurstCount,
      totalEventsTriggered: prev.totalEventsTriggered + 1,
    }));

    // Start continuous spawn inside the 5 second window
    const spawnDelay = density === 'sparse' ? 180 : density === 'standard' ? 105 : 65;

    spawnIntervalRef.current = setInterval(() => {
      const p = customParticleAdjuster(createBalloon());
      setParticles(prev => [...prev, p]);
      setStats(prev => ({
        ...prev,
        totalBalloonsTriggered: prev.totalBalloonsTriggered + 1,
      }));
    }, spawnDelay);

    // Establish precision countdown timer
    const timerStart = Date.now();
    const TIMEOUT_DURATION = 5000; // 5 seconds

    countdownIntervalRef.current = setInterval(() => {
      const elapsed = Date.now() - timerStart;
      const remainingSeconds = Math.max(0, (TIMEOUT_DURATION - elapsed) / 1000);
      setTimeLeft(remainingSeconds);

      if (remainingSeconds <= 0) {
        // Spawning period complete
        if (spawnIntervalRef.current) {
          clearInterval(spawnIntervalRef.current);
          spawnIntervalRef.current = null;
        }
        if (countdownIntervalRef.current) {
          clearInterval(countdownIntervalRef.current);
          countdownIntervalRef.current = null;
        }
        setActiveType(null);
      }
    }, 40);
  };

  // Complete manually clean setup
  const forceClearSimulation = () => {
    stopSimulation();
    setActiveType(null);
    setTimeLeft(0);
    setParticles([]);
  };

  // Percentage computed for circular progress ring
  const activePercentRemaining = (timeLeft / 5.0) * 100;

  return (
    <div className="w-full min-h-screen bg-neutral-950 text-neutral-100 flex flex-col font-sans relative overflow-hidden selection:bg-cyan-500 selection:text-neutral-950">
      
      {/* Background ambient lighting gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-neutral-900/40 via-neutral-950 to-neutral-950 pointer-events-none z-0" />
      
      {/* Visual aesthetic corner borders */}
      <div className="absolute top-0 left-0 w-32 h-32 border-t border-l border-neutral-800/40 pointer-events-none z-10 m-6" />
      <div className="absolute top-0 right-0 w-32 h-32 border-t border-r border-neutral-800/40 pointer-events-none z-10 m-6" />
      <div className="absolute bottom-0 left-0 w-32 h-32 border-b border-l border-neutral-800/40 pointer-events-none z-10 m-6" />
      <div className="absolute bottom-0 right-0 w-32 h-32 border-b border-r border-neutral-800/40 pointer-events-none z-10 m-6" />

      {/* Floating Particle Viewport overlay (The particles float across the entire screen including behind panels) */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-20">
        {particles.map(p => (
          <ParticleRenderer key={p.id} particle={p} />
        ))}
      </div>

      {/* Header Brand bar */}
      <header className="w-full max-w-7xl mx-auto px-6 py-8 flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-neutral-900 z-30">
        <div className="flex items-center space-x-3">
          <div className="h-9 w-9 rounded-lg bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/10">
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-white stroke-2" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12c0-1.232-.046-2.453-.138-3.662a4.006 4.006 0 00-3.7-3.7 48.656 48.656 0 00-7.324 0 4.006 4.006 0 00-3.7 3.7C4.547 9.547 4.5 10.768 4.5 12s.047 2.453.138 3.662a4.006 4.006 0 003.7 3.7 48.656 48.656 0 007.324 0 4.006 4.006 0 003.7-3.7c.092-1.209.138-2.43.138-3.662z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 10.5l3 3 3-3" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-display font-medium tracking-wide text-neutral-150 uppercase">
              Atmosphere Simulation Console
            </h1>
            <p className="text-xs text-neutral-500 font-sans mt-0.5">
              High-Fidelity Procedural Vector Particle Sandbox
            </p>
          </div>
        </div>
        <div className="mt-4 sm:mt-0 flex items-center space-x-4">
          <div className="px-3 py-1 bg-neutral-900 border border-neutral-800 rounded-full text-[11px] font-mono text-neutral-400 flex items-center space-x-1.5 focus:outline-none">
            <span className="relative flex h-2 w-2">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${activeType ? 'bg-cyan-400' : 'bg-amber-400'} opacity-75`}></span>
              <span className={`relative inline-flex rounded-full h-2 w-2 ${activeType ? 'bg-cyan-500' : 'bg-amber-500'}`}></span>
            </span>
            <span>SIMULATION LEVEL: {activeType ? 'RUNNING' : 'STEADY'}</span>
          </div>
        </div>
      </header>

      {/* Main Core Layout */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start z-30">
        
        {/* Left Side: Simulation Controls & Triggers (7 cols on large desktop) */}
        <section className="lg:col-span-7 flex flex-col space-y-8" id="simulation-trigger-panel">
          
          {/* Main Control Card */}
          <div className="bg-neutral-900/60 backdrop-blur-md border border-neutral-800 rounded-2xl p-6 sm:p-8 shadow-xl shadow-black/40">
            <h2 className="text-lg font-display font-medium text-neutral-200 tracking-tight flex items-center">
              <span className="mr-2 text-cyan-400 font-bold">&#10022;</span>
              Active Trigger Controls
            </h2>
            <p className="text-xs text-neutral-400 font-sans mt-1 leading-relaxed">
              Initiate the desired high-fidelity visual particle stream. Upon click, 
              the selected generator will spawn medium-sized particles continuously to fulfill a <strong>5-second rendering simulation</strong>.
            </p>

            {/* Core Action Trigger Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
              
              {/* TRIGGER BUTTON: SNOWFLAKES */}
              <button
                id="btn-snowflakes"
                onClick={handleSnowflakesTrigger}
                className={`relative group h-24 rounded-xl border border-dashed transition-all duration-350 overflow-hidden flex flex-col justify-center items-center px-4 cursor-pointer text-center ${
                  activeType === 'snowflakes'
                    ? 'border-cyan-500 bg-cyan-950/20 text-cyan-200 ring-2 ring-cyan-500/20 shadow-[0_0_25px_rgba(6,182,212,0.1)]'
                    : 'border-neutral-800 bg-neutral-950/50 hover:border-cyan-500/50 hover:bg-neutral-900/80 text-neutral-300 hover:text-cyan-200'
                }`}
              >
                {/* Glow Backdrop */}
                <div className="absolute inset-0 bg-radial from-cyan-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="flex items-center space-x-2.5 z-10">
                  <Snowflake 
                    className={`h-6 w-6 stroke-1.5 transition-transform duration-700 ${
                      activeType === 'snowflakes' ? 'animate-spin text-cyan-400' : 'text-neutral-400 group-hover:text-cyan-400'
                    }`} 
                  />
                  <span className="font-display text-base font-medium tracking-wide">Snowflakes</span>
                </div>
                <span className="text-[10px] text-neutral-500 group-hover:text-cyan-400/70 font-mono mt-1 z-10">
                  Medium crystalline fall • top to bottom
                </span>
                
                {activeType === 'snowflakes' && (
                  <div className="absolute bottom-1 right-2 flex items-center text-[9px] text-cyan-400 font-mono">
                    <span className="mr-1 animate-pulse">●</span> GENERATOR ENGAGED
                  </div>
                )}
              </button>

              {/* TRIGGER BUTTON: BALLOONS */}
              <button
                id="btn-balloons"
                onClick={handleBalloonsTrigger}
                className={`relative group h-24 rounded-xl border border-dashed transition-all duration-350 overflow-hidden flex flex-col justify-center items-center px-4 cursor-pointer text-center ${
                  activeType === 'balloons'
                    ? 'border-rose-500 bg-rose-950/20 text-rose-200 ring-2 ring-rose-500/20 shadow-[0_0_25px_rgba(244,63,94,0.1)]'
                    : 'border-neutral-800 bg-neutral-950/50 hover:border-rose-500/50 hover:bg-neutral-900/80 text-neutral-300 hover:text-rose-200'
                }`}
              >
                {/* Glow Backdrop */}
                <div className="absolute inset-0 bg-radial from-rose-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="flex items-center space-x-2.5 z-10">
                  {/* Miniature beautiful custom inline SVG balloon decoration */}
                  <svg 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    className={`h-6 w-5 transition-transform duration-500 ${
                      activeType === 'balloons' ? 'translate-y-[-4px] text-rose-400' : 'text-neutral-400 group-hover:translate-y-[-2px] group-hover:text-rose-400'
                    }`}
                  >
                    <path d="M12,4 C8.5,4 6,6.5 6,10 C6,14.5 12,18 12,18 C12,18 18,14.5 18,10 C18,6.5 15.5,4 12,4 Z" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.5" />
                    <polygon points="12,17 10,20 14,20" fill="currentColor" />
                    <path d="M12,20 C10,21.5 13,23 11,24" stroke="currentColor" strokeWidth="1" />
                  </svg>
                  <span className="font-display text-base font-medium tracking-wide">Balloons</span>
                </div>
                <span className="text-[10px] text-neutral-500 group-hover:text-rose-400/70 font-mono mt-1 z-10">
                  Medium buoyant float • bottom to top
                </span>

                {activeType === 'balloons' && (
                  <div className="absolute bottom-1 right-2 flex items-center text-[9px] text-rose-400 font-mono">
                    <span className="mr-1 animate-pulse">●</span> GENERATOR ENGAGED
                  </div>
                )}
              </button>

            </div>

            {/* Simulated Live Countdown Tracker (if active or idle) */}
            <div id="simulation-timer-console" className="mt-8 pt-6 border-t border-neutral-800/80">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <Timer className={`h-4.5 w-4.5 ${activeType ? 'text-cyan-400 animate-pulse' : 'text-neutral-500'}`} />
                  <span className="text-xs font-mono font-medium tracking-wider text-neutral-300 uppercase">
                    Render Timer Countdown
                  </span>
                </div>
                <div className="text-sm font-mono text-neutral-200">
                  {activeType ? (
                    <span className="px-2.5 py-0.5 rounded bg-neutral-800 border border-neutral-700/80 text-cyan-400 font-semibold font-mono animate-pulse">
                      {timeLeft.toFixed(2)}s REMAINING
                    </span>
                  ) : (
                    <span className="px-2.5 py-0.5 rounded bg-neutral-950 border border-neutral-900 text-neutral-600 font-semibold font-mono">
                      SYSTEM IDLE
                    </span>
                  )}
                </div>
              </div>

              {/* Progress track */}
              <div className="mt-4 w-full h-2 bg-neutral-950 rounded-full overflow-hidden border border-neutral-900">
                <div
                  style={{ width: activeType ? `${activePercentRemaining}%` : '0%' }}
                  className={`h-full transition-all duration-75 rounded-full ${
                    activeType === 'snowflakes' 
                      ? 'bg-gradient-to-r from-emerald-500 to-cyan-400' 
                      : 'bg-gradient-to-r from-rose-500 to-amber-400'
                  }`}
                />
              </div>

              {/* Micro instructions under the countdown */}
              <div className="flex items-center justify-between mt-3 text-[10px] text-neutral-500">
                <span>0.00s (Finished)</span>
                {activeType && (
                  <span className="animate-pulse text-neutral-400 font-mono">
                    Spawning {activeType === 'snowflakes' ? 'Crystals' : 'Spheres'}...
                  </span>
                )}
                <span>5.00s (Triggered)</span>
              </div>
            </div>

            {/* Clear Button */}
            <div className="mt-6 flex justify-end">
              <button
                id="btn-force-clear"
                onClick={forceClearSimulation}
                className="px-4 py-2 text-xs font-mono rounded-lg border border-neutral-800 hover:border-red-500/40 hover:bg-red-950/10 text-neutral-400 hover:text-red-400 transition-all duration-200 flex items-center space-x-2 cursor-pointer shadow-sm"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Canvas Workspace</span>
              </button>
            </div>

          </div>

          {/* Interactive Parameters Config Dashboard Panel */}
          <div className="bg-neutral-900/60 backdrop-blur-md border border-neutral-800 rounded-2xl p-6 shadow-lg shadow-black/40">
            <h2 className="text-sm font-display font-medium text-neutral-300 tracking-wide flex items-center">
              <Sliders className="mr-2 h-4 w-4 text-cyan-400" />
              Dynamic Fluid Adjusters
            </h2>
            <p className="text-[11px] text-neutral-500 mt-0.5 leading-relaxed">
              Alter the underlying physical configuration variables to customize the particle density and side wobble wind velocity.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              
              {/* Density Config Selector */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-neutral-400 flex items-center">
                    <Layers3 className="mr-1.5 h-3.5 w-3.5 text-cyan-400/80" />
                    Particle Density Volume
                  </span>
                  <span className="font-mono text-[10px] text-cyan-400 uppercase font-semibold">
                    {density}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2 bg-neutral-950 p-1 rounded-lg border border-neutral-800">
                  {(['sparse', 'standard', 'rich'] as const).map(item => (
                    <button
                      key={item}
                      id={`density-preset-${item}`}
                      onClick={() => setDensity(item)}
                      className={`py-1 text-[10px] sm:text-xs font-mono rounded cursor-pointer capitalize transition-all duration-150 ${
                        density === item
                          ? 'bg-neutral-800 text-white font-medium shadow-sm border border-neutral-700/50'
                          : 'text-neutral-500 hover:text-neutral-300'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              {/* Wind Sway Config Selector */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-neutral-400 flex items-center">
                    <Wind className="mr-1.5 h-3.5 w-3.5 text-rose-400/80" />
                    Wind Drift Intensity
                  </span>
                  <span className="font-mono text-[10px] text-rose-400 uppercase font-semibold">
                    {windForce}
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-1.5 bg-neutral-950 p-1 rounded-lg border border-neutral-800">
                  {(['static', 'gentle', 'moderate', 'gale'] as const).map(item => (
                    <button
                      key={item}
                      id={`wind-force-${item}`}
                      onClick={() => setWindForce(item)}
                      className={`py-1 text-[10px] font-mono rounded cursor-pointer capitalize transition-all duration-150 ${
                        windForce === item
                          ? 'bg-neutral-800 text-white font-medium shadow-sm border border-neutral-700/50'
                          : 'text-neutral-500 hover:text-neutral-300'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </section>

        {/* Right Side: Operational Metrics & Diagnostics (5 cols on large desktop) */}
        <section className="lg:col-span-5 flex flex-col space-y-6" id="simulation-diagnostics-panel">
          
          {/* Active Statistics Card */}
          <div className="bg-neutral-900/60 backdrop-blur-md border border-neutral-800 rounded-2xl p-6 shadow-xl shadow-black/40">
            <h2 className="text-sm font-display font-medium text-neutral-350 tracking-wider flex items-center uppercase">
              <BarChart3 className="mr-2 h-4 w-4 text-cyan-400" />
              Live Diagnostics Monitor
            </h2>
            
            {/* Simple stats presentation list */}
            <div className="space-y-4 mt-6">
              
              <div className="flex items-center justify-between p-3 rounded-lg bg-neutral-950/80 border border-neutral-800/40">
                <div className="space-y-0.5">
                  <div className="text-[10px] text-neutral-500 font-mono uppercase tracking-wider">
                    Total Snowflakes Triggered
                  </div>
                  <div className="text-xs text-neutral-300 font-medium">Crystalline Spawns</div>
                </div>
                <div className="text-xl font-display font-semibold text-neutral-100 font-mono" id="stat-total-snowflakes">
                  {stats.totalSnowflakesTriggered}
                </div>
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg bg-neutral-950/80 border border-neutral-800/40">
                <div className="space-y-0.5">
                  <div className="text-[10px] text-neutral-500 font-mono uppercase tracking-wider">
                    Total Balloons Triggered
                  </div>
                  <div className="text-xs text-neutral-300 font-medium">Buoyancy Spawns</div>
                </div>
                <div className="text-xl font-display font-semibold text-neutral-100 font-mono" id="stat-total-balloons">
                  {stats.totalBalloonsTriggered}
                </div>
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg bg-cyan-950/10 border border-cyan-900/20">
                <div className="space-y-0.5">
                  <div className="text-[10px] text-cyan-500/80 font-mono uppercase tracking-wider font-semibold">
                    Active Elements on Screen
                  </div>
                  <div className="text-xs text-cyan-200/90 font-medium font-sans">
                    Cleaned dynamically via garbage collector
                  </div>
                </div>
                <div className="text-2xl font-display font-bold text-cyan-400 font-mono" id="stat-active-count">
                  {particles.length}
                </div>
              </div>

            </div>
          </div>

          {/* Theoretical specifications document card */}
          <div className="bg-neutral-900/40 border border-neutral-800/50 rounded-2xl p-6 text-xs text-neutral-400 leading-relaxed space-y-4">
            <h3 className="font-display font-semibold text-neutral-300 tracking-wide uppercase flex items-center">
              <AlertCircle className="mr-1.5 h-3.5 w-3.5 text-neutral-400" />
              Environmental Specifications
            </h3>
            
            <p>
              Crystalline snowflakes utilize an automated vector transformation model mapping 
              vertical progress over customized translation lines from <code className="text-cyan-400 font-mono">-80px</code> (above screen viewport) 
              to <code className="text-cyan-400 font-mono">105vh</code>.
            </p>

            <p>
              Latex helium bubbles execute a reverse drift translation, starting at 
              <code className="text-rose-450 font-mono">110vh</code> (below viewport) and terminating 
              at <code className="text-rose-450 font-mono">-100px</code>, rendering with layered SVG gradients 
              to deliver a shiny, 3-dimensional spherical aesthetic.
            </p>

            <p className="border-t border-neutral-800/65 pt-3 mt-1 text-[10px] text-neutral-500 font-sans">
              Precision timers operate through asynchronous interval buffers calibrated to execute for exactly 5000 milliseconds upon user engagement.
            </p>
          </div>

        </section>

      </main>

      {/* Humble design credit footer */}
      <footer className="w-full max-w-7xl mx-auto px-6 py-6 border-t border-neutral-900 text-center text-[11px] text-neutral-600 tracking-wide font-sans mt-auto z-30">
        <p>Interactive Atmosphere Simulation Suite &copy; 2026. Built with elegant React vectors.</p>
      </footer>

    </div>
  );
}
