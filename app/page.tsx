"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Copy } from "lucide-react";

export default function PortfolioStyleLandingPage() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("npm install flockml");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#000000] text-[#EDEDED] flex flex-col justify-between selection:bg-white selection:text-black relative overflow-x-hidden font-sans">
      
      {/* ─── TOP RIGHT BLENDED NAVBAR ─── */}
      <header className="fixed top-0 inset-x-0 z-50 bg-[#000000]/80 backdrop-blur-xl border-b border-[rgba(255,255,255,0.06)]">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* Logo on Left */}
          <Link href="/" className="flex items-center space-x-2.5 group">
            <span className="w-2.5 h-2.5 rounded-full bg-[#34D399] animate-pulse"></span>
            <span className="text-sm sm:text-base font-bold tracking-wider text-white uppercase">
              FLOCKML
            </span>
          </Link>

          {/* Navigation Links on Right */}
          <div className="flex items-center gap-6 sm:gap-8">
            <nav className="hidden md:flex items-center space-x-6 text-xs sm:text-sm text-[#A1A1AA]">
              <Link href="/docs" className="hover:text-white transition-colors">How It Works</Link>
              <Link href="/math" className="hover:text-white transition-colors">Architecture</Link>
              <a 
                href="https://www.npmjs.com/package/flockml" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-white transition-colors flex items-center gap-1 text-[#F87171]"
              >
                NPM Package <ArrowUpRight size={11} />
              </a>
              <a 
                href="https://github.com/supratim1609/flock-ml" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-white transition-colors flex items-center gap-1"
              >
                GitHub <ArrowUpRight size={11} />
              </a>
            </nav>

            <Link 
              href="/docs/01-quickstart" 
              className="text-xs sm:text-sm px-4 py-2 rounded-lg bg-white text-black font-semibold hover:bg-[#D4D4D8] transition-all flex items-center gap-1.5 shadow-[0_0_20px_rgba(255,255,255,0.15)]"
            >
              <span>Get Started</span>
              <ArrowRight size={12} />
            </Link>
          </div>

        </div>
      </header>

      {/* ─── HERO SECTION ─── */}
      <main className="flex-1 max-w-5xl mx-auto px-6 pt-40 sm:pt-48 pb-28 w-full flex flex-col justify-center">
        
        {/* Simple Status Pill */}
        <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full border border-[rgba(255,255,255,0.08)] bg-[#0A0A0E] text-[#D4D4D8] text-xs font-semibold mb-8 w-fit">
          <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]"></span>
          <span>Open-Source &amp; Free to Use</span>
          <span className="text-[#52525B]">/</span>
          <span className="text-white">v1.4.0</span>
        </div>

        {/* High-Contrast Hero Title */}
        <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-tight text-white leading-[1.05] mb-6 max-w-4xl">
          Distributed AI. <br />
          <span className="text-[#666666] font-normal">In the browser.</span>
        </h1>

        {/* Direct, Non-Techy Subhead */}
        <p className="text-base sm:text-xl text-[#A1A1AA] max-w-2xl leading-relaxed mb-10 font-normal">
          Instead of paying thousands for expensive cloud servers, FlockML connects your existing laptops, phones, and computers into a private network to run heavy AI models right inside your browser.
        </p>

        {/* 1-Click Install Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-20 max-w-lg">
          <div 
            onClick={handleCopy}
            className="flex-1 flex items-center justify-between bg-[#0A0A0E] border border-[rgba(255,255,255,0.1)] hover:border-[rgba(255,255,255,0.25)] rounded-xl px-5 py-3.5 text-xs sm:text-sm text-white cursor-pointer transition-all group font-mono shadow-2xl"
          >
            <div className="flex items-center space-x-2.5">
              <span className="text-[#71717A]">$</span>
              <span className="font-semibold text-white">npm install flockml</span>
            </div>
            <span className="text-[#A1A1AA] group-hover:text-white transition-colors text-xs font-sans font-bold">
              {copied ? "COPIED" : "COPY"}
            </span>
          </div>

          <a 
            href="https://www.npmjs.com/package/flockml" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="px-6 py-3.5 rounded-xl border border-[rgba(255,255,255,0.18)] hover:border-white bg-[#0A0A0E] text-white text-xs sm:text-sm font-bold transition-all flex items-center justify-center space-x-1.5"
          >
            <span>View on NPM</span>
            <ArrowUpRight size={14} />
          </a>
        </div>

        {/* 4 Direct Value Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-8 border-y border-[rgba(255,255,255,0.08)] mb-28 text-left">
          <div>
            <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight">0 Server Bills</div>
            <div className="text-xs text-[#A1A1AA] mt-1 font-medium">Runs on Hardware You Own</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight">100% Private</div>
            <div className="text-xs text-[#A1A1AA] mt-1 font-medium">Data Never Leaves Your Network</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight">1 Line of Code</div>
            <div className="text-xs text-[#A1A1AA] mt-1 font-medium">Drop Into Any Website or App</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Zero Setup</div>
            <div className="text-xs text-[#A1A1AA] mt-1 font-medium">No Drivers or Installs Needed</div>
          </div>
        </div>

        {/* ─── HOW IT WORKS (SIMPLE 3-STEP STORY) ─── */}
        <div className="mb-28">
          <div className="mb-10">
            <span className="text-xs font-mono text-[#71717A] tracking-wider uppercase block mb-2">
              [ HOW IT WORKS ]
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2 tracking-tight">
              Powerful AI. Shared by your devices.
            </h2>
            <p className="text-sm text-[#A1A1AA]">
              No complicated cloud setups. Just peer-to-peer compute.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            
            <div className="glass-pitch p-6 rounded-2xl">
              <div className="text-xs font-mono text-[#71717A] mb-3">STEP 01</div>
              <h3 className="text-base sm:text-lg font-bold text-white mb-2">Connect Your Devices</h3>
              <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                Open your website on a laptop, tablet, or phone. FlockML instantly groups their idle memory into a single shared supercomputer.
              </p>
            </div>

            <div className="glass-pitch p-6 rounded-2xl">
              <div className="text-xs font-mono text-[#71717A] mb-3">STEP 02</div>
              <h3 className="text-base sm:text-lg font-bold text-white mb-2">Split the AI Model</h3>
              <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                Large AI models (like 70B parameters) are automatically sliced into small pieces so even basic laptops can run their part smoothly.
              </p>
            </div>

            <div className="glass-pitch p-6 rounded-2xl">
              <div className="text-xs font-mono text-[#71717A] mb-3">STEP 03</div>
              <h3 className="text-base sm:text-lg font-bold text-white mb-2">Instant Responses</h3>
              <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                Get fast, private answers directly on your screen. If one device drops off or closes its tab, the other devices take over seamlessly.
              </p>
            </div>

          </div>
        </div>

        {/* ─── SIMPLE DEVELOPER CODE WINDOW ─── */}
        <div className="mb-24">
          <div className="mb-8">
            <span className="text-xs font-mono text-[#71717A] tracking-wider uppercase block mb-2">
              [ DEVELOPER QUICKSTART ]
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2 tracking-tight">
              Add to your project in seconds
            </h2>
            <p className="text-sm text-[#A1A1AA]">
              Works in standard JavaScript and TypeScript with zero backend configuration.
            </p>
          </div>

          <div className="rounded-2xl border border-[rgba(255,255,255,0.1)] bg-[#07070B] shadow-2xl overflow-hidden">
            <div className="flex justify-between items-center px-5 py-3 border-b border-[rgba(255,255,255,0.06)] bg-[#040407]">
              <div className="flex space-x-2">
                <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]/60"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]/60"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F]/60"></div>
              </div>
              <span className="font-mono text-xs text-[#71717A]">app.ts</span>
              <button 
                onClick={handleCopy}
                className="text-[#71717A] hover:text-white text-xs font-mono transition-colors"
              >
                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            <div className="p-6 sm:p-8 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto text-[#EDEDED] bg-[#000000]">
              <pre>{`import { FlockNode } from 'flockml';

// 1. Start an in-browser AI node with safe memory limits
const node = new FlockNode({ runtime: 'webgpu' });

// 2. Load and slice a model across connected peers
await node.loadModelShard({
  model: 'meta-llama/Llama-3-70B',
  layerRange: [0, 10]
});

// 3. Generate answers locally with zero server costs
const response = await node.forward(inputTokens);
console.log('AI response generated locally with $0 cloud bill!');`}</pre>
            </div>
          </div>
        </div>

        {/* ─── DOCUMENTATION CTA ─── */}
        <div className="rounded-3xl glass-pitch p-8 sm:p-12 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-1.5">
              Ready to explore the technology?
            </h2>
            <p className="text-xs sm:text-sm text-[#A1A1AA]">
              Read full tutorials, mathematical breakdowns, and live code examples.
            </p>
          </div>

          <Link
            href="/docs/01-quickstart"
            className="px-6 py-3 rounded-xl bg-white text-black text-xs sm:text-sm font-bold hover:bg-[#D4D4D8] transition-colors flex items-center space-x-1.5 whitespace-nowrap"
          >
            <span>Read Docs</span>
            <ArrowRight size={13} />
          </Link>
        </div>

      </main>

      {/* ─── FOOTER ─── */}
      <footer className="border-t border-[rgba(255,255,255,0.08)] py-10 bg-[#000000]">
        <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 text-xs sm:text-sm text-[#71717A]">
          <div className="flex items-center space-x-3 text-white font-medium">
            <span className="w-2 h-2 rounded-full bg-[#34D399]"></span>
            <span className="font-bold">FLOCKML</span>
            <span className="text-[#3F3F46]">/</span>
            <span className="text-[#71717A]">Peer-to-Peer AI Network</span>
          </div>

          <div className="flex items-center space-x-6 font-medium">
            <Link href="/docs" className="hover:text-white transition-colors">Documentation</Link>
            <Link href="/math" className="hover:text-white transition-colors">Architecture</Link>
            <a href="https://www.npmjs.com/package/flockml" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors text-[#F87171]">NPM</a>
            <a href="https://github.com/supratim1609/flock-ml" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
            <a href="mailto:supratim@flockml.com" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
