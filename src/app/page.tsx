"use client";

import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Zap, MapPin, BarChart3, TrendingUp, History, Activity, ShieldAlert, Cpu, Globe, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  const heritageImg = PlaceHolderImages.find(p => p.id === "meenakshi-temple")?.imageUrl || "";
  const commandImg = PlaceHolderImages.find(p => p.id === "command-center")?.imageUrl || "";

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0F] text-white selection:bg-primary/30">
      <Navbar />

      <main className="flex-grow gold-grid-bg">
        {/* Cinematic Hero Section */}
        <section className="relative pt-32 pb-24 overflow-hidden border-b border-white/5">
          <div className="container mx-auto px-6 text-center z-10 relative">
            <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 mb-10">
              <ShieldCheck className="w-4 h-4" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em]">Institutional Grade Intelligence v2.6.1</span>
            </div>

            <h1 className="text-6xl md:text-9xl font-black tracking-tighter mb-10 leading-[0.85] liquid-gold-text uppercase">
              Madurai Once Revered.<br />Now Reimagined.
            </h1>

            <p className="text-xl md:text-2xl text-slate-400 mb-16 max-w-4xl mx-auto leading-relaxed font-light">
              Restoring the sanctity of the ancient Lotus City through 2026 Strategic Governance. Transforming urban pressure into streamlined municipal precision.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mb-24">
              <Link href="/login">
                <Button size="lg" className="rounded-full h-20 px-14 text-xl font-black bg-primary hover:bg-primary/90 text-black shadow-[0_0_50px_rgba(212,175,55,0.3)] transition-all hover:scale-105 uppercase tracking-widest">
                  REPORT ISSUE
                  <Zap className="ml-3 w-6 h-6" />
                </Button>
              </Link>
              <Link href="/municipal">
                <Button size="lg" variant="outline" className="rounded-full h-20 px-14 text-xl font-black border-white/10 hover:bg-white/5 transition-all uppercase tracking-widest">
                 Municipal Login
                  <BarChart3 className="ml-3 w-6 h-6" />
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-1 gap-8 max-w-7xl mx-auto">
              <div className="relative group">
                <div className="aspect-[16/7] rounded-[2.5rem] overflow-hidden gold-border relative shadow-2xl">
                  <Image
                    src={heritageImg}
                    alt="Madurai Heritage"
                    fill
                    priority
                    className="object-cover transition-all duration-1000 group-hover:scale-105"
                    data-ai-hint="Meenakshi Temple"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-12 left-12 right-12 text-left max-w-4xl">
                    <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-3">Heritage Asset Management</p>
                    <h2 className="text-5xl font-bold tracking-tighter uppercase italic mb-6">The Temple City Under Transformation</h2>
                    <p className="text-slate-200 text-lg font-light leading-relaxed">
                      Madurai has stood for over 2,500 years as a spiritual, cultural, and architectural beacon.
                      Anchored by the sacred Meenakshi Amman Temple, the ancient "Lotus City" was designed with cosmic symmetry and civic precision.
                      CleanSight v2.6.1 restores that balance through predictive systems and structured visibility.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* The Institutional Vision Section */}
        <section className="py-40 relative overflow-hidden bg-black/40">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="text-center mb-24">
              <div className="flex items-center justify-center gap-4 text-primary mb-6">
                <History className="w-8 h-8" />
                <span className="text-xs font-black uppercase tracking-[0.4em]">Ancient Sanctity × Strategic Sovereignty</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-none uppercase mb-8">
                The Institutional <br /><span className="text-slate-500">Vision</span>
              </h2>
              <p className="text-xl text-slate-400 leading-relaxed font-light max-w-3xl mx-auto italic">
                "Madurai does not need modernization. It needs precision governance layered onto heritage infrastructure. CleanSight v2.6.1 stabilizes a living civilization."
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <FeatureCard
                title="Strategic Triage"
                desc="Determined by institutional weightings, performing waste classification and density modeling via rigorous municipal rules."
                icon={ShieldCheck}
              />
              <FeatureCard
                title="Spatial Intelligence"
                desc="Ward-level anomaly detection and cluster density mapping with recurring hotspot prediction."
                icon={MapPin}
              />
              <FeatureCard
                title="SLA Optimization"
                desc="Officer assignment optimization and breach prediction modeling for performance accountability."
                icon={TrendingUp}
              />
              <FeatureCard
                title="Public Ledger"
                desc="Every report becomes a traceable civic event, ensuring operational legitimacy is measured, not assumed."
                icon={Globe}
              />
            </div>
          </div>
        </section>

        {/* Civic Impact Index Section */}
        <section className="py-40 bg-primary/5">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div>
                <h2 className="text-5xl font-black tracking-tighter uppercase mb-10">Civic Impact Index</h2>
                <div className="space-y-8">
                  <StatRow label="SLA Compliance" value="94%" />
                  <StatRow label="Triage Latency" value="12ms" />
                  <StatRow label="Severity Accuracy" value="98%" />
                  <StatRow label="Geo-Mapping Precision" value="99.2%" />
                  <StatRow label="Citizen Satisfaction" value="91%" />
                </div>
              </div>
              <div className="glass p-12 gold-border border-primary/20">
                <ShieldAlert className="w-16 h-16 text-primary mb-8" />
                <h3 className="text-3xl font-black mb-6 tracking-tighter uppercase">Strategic Control Layer</h3>
                <div className="flex flex-wrap items-center gap-3 text-xs font-black text-slate-500 uppercase tracking-widest">
                  <span>Citizen Node</span>
                  <ArrowRight className="w-4 h-4" />
                  <span>Strategic Engine</span>
                  <ArrowRight className="w-4 h-4" />
                  <span>Severity Matrix</span>
                  <ArrowRight className="w-4 h-4" />
                  <span>Ward Allocation</span>
                  <ArrowRight className="w-4 h-4" />
                  <span>SLA Monitor</span>
                  <ArrowRight className="w-4 h-4" />
                  <span className="text-primary">Public Ledger</span>
                </div>
                <p className="text-slate-400 mt-10 leading-relaxed font-light">
                  Our objective is not cosmetic cleanliness — it is infrastructural dignity. Every interaction is encoded for absolute municipal transparency via our strategic control layer.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Live Heat Signal Monitor */}
        <section className="py-40 border-t border-white/5">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="flex items-center justify-between mb-16">
              <h2 className="text-4xl font-black tracking-tighter uppercase">Live Heat Signal</h2>
              <div className="flex items-center gap-3 px-6 py-2 glass gold-border text-primary font-black text-[10px] tracking-widest">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                GRID SYNC ACTIVE
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <HeatSignal ward="Ward 18" status="Elevated cluster activity" type="warning" />
              <HeatSignal ward="Ward 32" status="SLA risk threshold approaching" type="risk" />
              <HeatSignal ward="Sector 05" status="Cleared and verified" type="nominal" />
            </div>
          </div>
        </section>

        {/* Leadership Statement */}
        <section className="py-40 bg-black relative overflow-hidden min-h-[600px] flex items-center">
          <div className="absolute inset-0 opacity-30 grayscale hover:grayscale-0 transition-all duration-1000">
            <Image
              src={commandImg}
              alt="Digital Governance Headquarters"
              fill
              className="object-cover"
              data-ai-hint="Digital Command"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black" />
          </div>
          <div className="container mx-auto px-6 max-w-4xl text-center relative z-10">
            <Globe className="w-16 h-16 text-primary mx-auto mb-12 animate-float" />
            <h3 className="text-4xl md:text-5xl font-black italic tracking-tighter mb-12 leading-tight">
              "Madurai’s legacy deserves structural precision. Our objective is infrastructural dignity. CleanSight establishes a measurable, transparent, and accountable sanitation grid for the Temple City."
            </h3>
            <div className="flex flex-col items-center">
              <div className="w-12 h-1 bg-primary mb-6 shadow-[0_0_15px_rgba(212,175,55,0.5)]" />
              <p className="font-black text-lg uppercase tracking-widest text-primary">Digital Governance Unit</p>
              <p className="text-xs text-slate-500 uppercase tracking-[0.3em] mt-2 font-bold">Madurai Smart City Digital Initiative, 2026</p>
            </div>
          </div>
        </section>

        {/* Internal Diagnostics (Investigative Division) */}
        <section className="py-32 border-y border-white/5 bg-black/40">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="glass p-12 gold-border border-slate-800 bg-white/[0.01]">
              <div className="flex items-center gap-4 mb-12">
                <Activity className="text-primary w-8 h-8" />
                <h2 className="text-3xl font-black tracking-tighter uppercase">Investigative Division</h2>
                <Badge className="ml-auto bg-emerald-500/10 text-emerald-500 border-emerald-500/20 px-4 py-1">NOMINAL</Badge>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
                <DiagnosticItem label="Grid Sync Latency" value="12ms" />
                <DiagnosticItem label="Logic Drift" value="Stable" />
                <DiagnosticItem label="Officer Dispatch" value="Balanced" />
                <DiagnosticItem label="System Throughput" value="4.1/min" />
                <DiagnosticItem label="Error Rate" value="<0.1%" />
              </div>
            </div>
          </div>
        </section>

        {/* Future Declaration Section */}
        <section className="py-40">
          <div className="container mx-auto px-6 max-w-7xl text-center">
            <h2 className="text-[10px] font-black text-primary uppercase tracking-[0.5em] mb-8">2030 PROJECTION</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-24">
              <div className="space-y-4">
                <p className="text-6xl font-black tracking-tighter text-white">40%</p>
                <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest">Reduction in unmanaged dumping</p>
              </div>
              <div className="space-y-4">
                <p className="text-6xl font-black tracking-tighter text-white">65%</p>
                <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest">Faster Ward-Level Response</p>
              </div>
              <div className="space-y-4">
                <p className="text-6xl font-black tracking-tighter text-white">100%</p>
                <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest">Transparency Visibility</p>
              </div>
            </div>
            <p className="text-3xl font-black tracking-tight uppercase max-w-3xl mx-auto leading-tight italic text-slate-400">
              Madurai will not decline under expansion. It will adapt with precision.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

function FeatureCard({ title, desc, icon: Icon }: any) {
  return (
    <div className="glass p-12 gold-border group hover:bg-white/[0.02] transition-colors relative h-full">
      <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center mb-10 group-hover:scale-110 transition-transform text-primary gold-glow">
        <Icon className="w-8 h-8" />
      </div>
      <h3 className="text-2xl font-bold mb-4 tracking-tighter uppercase">{title}</h3>
      <p className="text-slate-400 leading-relaxed font-light text-sm">{desc}</p>
    </div>
  );
}

function StatRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-4 border-b border-white/5">
      <span className="text-sm font-black text-slate-500 uppercase tracking-widest">{label}</span>
      <span className="text-2xl font-black liquid-gold-text">{value}</span>
    </div>
  );
}

function HeatSignal({ ward, status, type }: { ward: string; status: string; type: 'warning' | 'risk' | 'nominal' }) {
  const colorMap = {
    warning: 'bg-red-500',
    risk: 'bg-amber-500',
    nominal: 'bg-emerald-500'
  };
  return (
    <div className="glass p-8 gold-border flex items-start gap-4 h-full">
      <div className={`w-3 h-3 rounded-full mt-1.5 animate-pulse ${colorMap[type]}`} />
      <div>
        <p className="text-lg font-black uppercase tracking-tight">{ward}</p>
        <p className="text-xs text-slate-500 font-light mt-1 uppercase tracking-widest">{status}</p>
      </div>
    </div>
  );
}

function DiagnosticItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">{label}</p>
      <p className="text-lg font-black text-white">{value}</p>
    </div>
  );
}
