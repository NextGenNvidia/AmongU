'use client';

import React from 'react';
import { StarryBackground } from '../components/animations/StarryBackground';
import { FloatingCrewmate } from '../components/animations/FloatingCrewmate';

export default function PermanentShutdownPage() {
  return (
    <main className="relative h-screen w-screen overflow-hidden bg-[#050811] text-gray-100 flex flex-col items-center justify-center px-4 sm:px-6 select-none">
      {/* Animated Starfield */}
      <StarryBackground />

      {/* Subtle Ambient Glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[520px] rounded-full bg-crew-red/10 blur-[120px]" />
        <div className="absolute -bottom-32 right-1/4 w-[420px] h-[420px] rounded-full bg-crew-cyan/10 blur-[120px]" />
      </div>

      {/* Drifting Background Crewmate */}
      <div className="pointer-events-none absolute right-[8%] top-[14%] opacity-25 hidden md:block">
        <FloatingCrewmate color="#c51111" size={88} speed="slow" />
      </div>
      <div className="pointer-events-none absolute left-[7%] bottom-[16%] opacity-20 hidden md:block rotate-[-18deg]">
        <FloatingCrewmate color="#38fedc" size={72} speed="slow" />
      </div>

      {/* Center Content Card */}
      <div className="relative z-10 w-full max-w-2xl">
        <div className="bg-gray-950/85 backdrop-blur-xl border-2 border-gray-800/90 rounded-3xl p-6 sm:p-10 shadow-[0_0_60px_rgba(0,0,0,0.85)] text-center space-y-6">
          {/* Status Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-950/70 border border-crew-red/40 text-red-300 text-[11px] font-mono font-bold tracking-widest uppercase">
            <span className="w-2 h-2 rounded-full bg-crew-red animate-pulse" />
            Transmission Terminated • Server Offline
          </div>

          {/* Brand & Headline */}
          <div className="space-y-3">
            <div className="flex items-center justify-center gap-2.5">
              <FloatingCrewmate color="#c51111" size={40} speed="fast" />
              <span className="font-display text-3xl sm:text-4xl tracking-wider text-white">
                <span className="text-crew-red">AMONG</span>U
              </span>
            </div>

            <h1
              className="font-display text-2xl sm:text-4xl md:text-[2.5rem] leading-tight text-white"
              style={{ textShadow: '0 3px 16px rgba(0,0,0,0.8)' }}
            >
              This website is now{' '}
              <span className="text-crew-red">permanently down</span>.
            </h1>

            <p className="text-sm sm:text-base text-gray-300 max-w-xl mx-auto leading-relaxed">
              The AmongU portal has been decommissioned and is no longer active. Thank you to
              every cadet who joined us on this mission.
            </p>
          </div>

          {/* Action Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1 text-left">
            <a
              href="https://nextgen-supercomputing.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-black/60 hover:bg-cyan-950/30 border border-gray-800 hover:border-crew-cyan/60 rounded-2xl p-4 transition-all flex flex-col justify-between gap-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase tracking-wider text-crew-cyan font-bold">
                  Explore More Opportunities
                </span>
                <span className="text-crew-cyan group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-sm">
                  ↗
                </span>
              </div>
              <p className="text-sm font-bold text-white group-hover:text-crew-cyan transition-colors truncate">
                nextgen-supercomputing.com
              </p>
              <p className="text-xs text-gray-400">
                Discover upcoming hackathons, projects, and club updates.
              </p>
            </a>

            <a
              href="mailto:dgxcoe@kiet.edu"
              className="group bg-black/60 hover:bg-emerald-950/25 border border-gray-800 hover:border-crew-lime/60 rounded-2xl p-4 transition-all flex flex-col justify-between gap-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase tracking-wider text-crew-lime font-bold">
                  Direct Contact
                </span>
                <span className="text-crew-lime group-hover:translate-x-0.5 transition-transform text-sm">
                  ✉
                </span>
              </div>
              <p className="text-sm font-bold text-white group-hover:text-crew-lime transition-colors truncate">
                dgxcoe@kiet.edu
              </p>
              <p className="text-xs text-gray-400">
                Reach out to our team for any queries or support.
              </p>
            </a>
          </div>

          {/* Primary CTA + Footer */}
          <div className="pt-2 space-y-4">
            <a
              href="https://nextgen-supercomputing.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3 rounded-full bg-crew-cyan hover:bg-cyan-300 text-black font-display text-sm sm:text-base tracking-wide transition-all shadow-[0_0_25px_rgba(56,254,220,0.25)] hover:scale-[1.02]"
            >
              <span>Visit nextgen-supercomputing.com</span>
              <span>↗</span>
            </a>

            <p className="text-[11px] font-mono text-gray-500">
              NextGen Supercomputing Club • KIET Deemed to be University
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
