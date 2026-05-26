"use client"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { 
  ShieldCheck, 
  Activity, 
  Cpu, 
  Globe, 
  FileText, 
  Fingerprint, 
  Check, 
  ArrowRight, 
  AlertTriangle,
  Lock,
  FileSignature,
  RefreshCw
} from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

// Navigation anchor index links for proper document structure
const clauses = [
  { id: "intro", title: "1. Security Scope" },
  { id: "collection", title: "2. Data Ingestion" },
  { id: "triage", title: "3. Triage & SLA Processing" },
  { id: "retention", title: "4. Cryptographic Ledger Retention" },
  { id: "rights", title: "5. Citizen Sovereignty Rights" },
  { id: "compliance", title: "6. Madurai Compliance Seal" }
]

export default function PrivacyPage() {
  const [activeSection, setActiveSection] = useState("intro")
  
  // Interactive Consent Signature states
  const [citizenId, setCitizenId] = useState("")
  const [isSigned, setIsSigned] = useState(false)
  const [signingLog, setSigningLog] = useState<string[]>([])
  const [isSigning, setIsSigning] = useState(false)

  // Auto scroll listener to update active section in index
  useEffect(() => {
    const handleScroll = () => {
      const sections = clauses.map(c => document.getElementById(c.id))
      const scrollPos = window.scrollY + 200

      for (let i = sections.length - 1; i >= 0; i--) {
        const sec = sections[i]
        if (sec && sec.offsetTop <= scrollPos) {
          setActiveSection(clauses[i].id)
          break
        }
      }
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Execute Virtual Attestation Seal
  const handleSignProtocol = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!citizenId.trim()) return

    setIsSigning(true)
    setSigningLog([])
    
    // Simulate consensus ledger stamping logs
    const logs = [
      `[LEDGER] Ingesting Citizen Attestation: ID_${citizenId.toUpperCase().replace(/\s+/g, '_')}`,
      `[SECURITY] Hashing signature with SHA-256... COMPLETED`,
      `[COMPLIANCE] Syncing block payload to Madurai Node 12...`,
      `[CONSENSUS] Data custody consensus: NOMINAL // PROTOCOL_SIGNED`
    ]

    for (let i = 0; i < logs.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 400))
      setSigningLog(prev => [...prev, logs[i]])
    }

    setIsSigning(false)
    setIsSigned(true)
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#050508] text-white selection:bg-primary/30 relative font-sans cyber-scanlines">
      {/* Background Neon HUD Grids */}
      <div className="absolute inset-0 cyber-hud-grid pointer-events-none opacity-15 z-0" />
      <div className="absolute inset-0 cyber-hud-grid-fine pointer-events-none opacity-30 z-0" />
      <div className="absolute inset-0 cyber-noise pointer-events-none z-0" />

      {/* Floating Holographic Ambient Orbs */}
      <div className="absolute top-[-20%] left-[-15%] w-[800px] h-[800px] bg-[#D4AF37]/5 rounded-full blur-[200px] pointer-events-none animate-pulse" style={{ animationDuration: '10s' }} />
      <div className="absolute bottom-[-15%] right-[-10%] w-[750px] h-[750px] bg-red-500/5 rounded-full blur-[180px] pointer-events-none animate-pulse" style={{ animationDuration: '15s' }} />

      <Navbar />

      <main className="flex-grow pt-32 px-4 md:px-8 pb-24 max-w-7xl w-full mx-auto z-10 relative">
        
        {/* Cinematic Title Header Block */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 text-[9px] font-black uppercase tracking-[0.25em] shadow-[0_0_15px_rgba(212,175,55,0.05)]">
            <Lock className="w-3.5 h-3.5" />
            Institutional Privacy & Consent Ledger
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-[0.95] liquid-gold-text">
            DATA PRIVACY <br />
            <span>PROTOCOL</span>
          </h1>
          <p className="text-slate-400 text-lg font-light max-w-2xl mx-auto leading-relaxed">
            Legal, cryptographic, and operational consensus framework governing data ingestion, SLA triage, and citizen sovereignty rights within the Madurai Smart Initiative.
          </p>
        </div>

        {/* Tactical Document Operations Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Interactive Index & Digital Stamp Seal (4 cols) */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            
            {/* Interactive Navigation Index Card */}
            <div className="glass gold-border rounded-[2rem] p-6 shadow-lg relative overflow-hidden bg-white/[0.01]">
              <div className="absolute top-2 left-4 text-[7px] font-mono tracking-widest text-[#D4AF37]/50 uppercase">[DOCUMENT_INDEX]</div>
              <h3 className="text-xs font-black uppercase text-white tracking-tight mb-4 pt-3 flex items-center gap-1.5 font-mono">
                <FileText className="w-4 h-4 text-[#D4AF37]" />
                CLAUSE DIRECTORIES
              </h3>

              <div className="space-y-2 font-mono text-[9px] text-left">
                {clauses.map(clause => (
                  <button
                    key={clause.id}
                    onClick={() => {
                      document.getElementById(clause.id)?.scrollIntoView({ behavior: "smooth", block: "center" })
                      setActiveSection(clause.id)
                    }}
                    className={`w-full text-left p-3 rounded-xl border transition-all flex items-center justify-between cursor-pointer ${
                      activeSection === clause.id 
                        ? 'bg-[#D4AF37]/15 border-[#D4AF37]/35 text-[#D4AF37] font-black shadow-[0_0_15px_rgba(212,175,55,0.08)]' 
                        : 'bg-black/40 border-white/5 text-slate-400 hover:text-white hover:border-white/10'
                    }`}
                  >
                    <span>{clause.title}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ))}
              </div>
            </div>

            {/* Interactive Dynamic Digital Consent Seal Card */}
            <div className="glass gold-border rounded-[2rem] p-6 shadow-lg relative overflow-hidden bg-white/[0.01] font-mono">
              <div className="absolute top-2 left-4 text-[7px] font-mono tracking-widest text-slate-500 uppercase">[CONSENSUS_SEAL]</div>
              <h3 className="text-xs font-black uppercase text-white tracking-tight mb-4 pt-3 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                SECURITY ASSURANCE
              </h3>

              <div className="space-y-4 text-left">
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center gap-3">
                  <Globe className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span className="text-[9px] text-emerald-400 leading-normal uppercase">
                    100% Cryptographic Data Custody. Absolutely zero monetization or third-party marketing brokers.
                  </span>
                </div>

                <div className="bg-black/50 border border-white/5 p-4 rounded-2xl flex items-start gap-2.5 text-[8px] text-slate-500 uppercase tracking-wide leading-normal">
                  <Cpu className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                  <span>
                    Data classification is secured via Local Ward Role-Based Access controls (RBAC) ensuring officer visibility matches target anomalies.
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: High-Fidelity Glass Clause Cards (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Clause 1: Security Scope */}
            <section id="intro" className="glass gold-border rounded-[2rem] p-8 shadow-lg relative overflow-hidden text-left bg-white/[0.01]">
              <div className="absolute top-2 left-4 text-[7px] font-mono tracking-widest text-slate-500 uppercase">[SECTION_01]</div>
              <h2 className="text-xl font-black uppercase text-[#D4AF37] tracking-tight mb-4 pt-2 font-mono flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#D4AF37]" />
                1. INSTITUTIONAL SECURITY SCOPE
              </h2>
              <div className="space-y-4 font-mono text-[10px] text-slate-400 leading-relaxed uppercase">
                <p>
                  CleanSight Civic Ops operates as a sovereign administrative protocol for the Madurai City Smart Initiative. This Privacy Protocol forms a binding data custody agreement between citizen guardians, municipal dispatch officers, and the central administrative ledger.
                </p>
                <p>
                  We declare absolute immunity from commercial advertising trackers. Every block of telemetry metadata is ingested solely to measure, manage, and scale the physical cleanliness grid of Madurai.
                </p>
              </div>
            </section>

            {/* Clause 2: Data Ingestion */}
            <section id="collection" className="glass gold-border rounded-[2rem] p-8 shadow-lg relative overflow-hidden text-left bg-white/[0.01]">
              <div className="absolute top-2 left-4 text-[7px] font-mono tracking-widest text-slate-500 uppercase">[SECTION_02]</div>
              <h2 className="text-xl font-black uppercase text-[#D4AF37] tracking-tight mb-4 pt-2 font-mono flex items-center gap-2">
                <Cpu className="w-5 h-5 text-[#D4AF37]" />
                2. DATA INGESTION & CLASSIFICATION
              </h2>
              <div className="space-y-4 font-mono text-[10px] text-slate-400 leading-relaxed uppercase">
                <p>
                  Our smart-city operating system monitors the following data segments to enforce infrastructural compliance:
                </p>
                <ul className="list-disc list-inside space-y-2 border border-white/5 p-4 rounded-xl bg-black/40">
                  <li><strong className="text-white">Citizen Identifiers:</strong> Secure email ID, assigned ward, and system-awarded reputation scoreboard.</li>
                  <li><strong className="text-white">Spatial Telemetry:</strong> Latitude and longitude coordinates mapping trash/drain anomalies inside geofences.</li>
                  <li><strong className="text-white">Compliance Evidence:</strong> Uploaded photographs verifying anomaly statuses before and after dispatcher runs.</li>
                  <li><strong className="text-white">Technical Metadata:</strong> System session logs, device specifications, and cryptographic Consensus tokens.</li>
                </ul>
              </div>
            </section>

            {/* Clause 3: Triage & SLA Processing */}
            <section id="triage" className="glass gold-border rounded-[2rem] p-8 shadow-lg relative overflow-hidden text-left bg-white/[0.01]">
              <div className="absolute top-2 left-4 text-[7px] font-mono tracking-widest text-slate-500 uppercase">[SECTION_03]</div>
              <h2 className="text-xl font-black uppercase text-[#D4AF37] tracking-tight mb-4 pt-2 font-mono flex items-center gap-2">
                <Activity className="w-5 h-5 text-[#D4AF37]" />
                3. TRIAGE & SLA PROCESSING
              </h2>
              <div className="space-y-4 font-mono text-[10px] text-slate-400 leading-relaxed uppercase">
                <p>
                  Data processing relies on automated AI triage filters assessing report severities:
                </p>
                <ul className="list-disc list-inside space-y-2 border border-white/5 p-4 rounded-xl bg-black/40">
                  <li><strong className="text-white">Automated Triage:</strong> Predicts anomaly severity (Low, Medium, High, Critical) using waste density grids.</li>
                  <li><strong className="text-white">Officer Dispatch Verification:</strong> Telemetry data is instantly visible to designated ward dispatchers to route sanitation crews.</li>
                  <li><strong className="text-white">SLA Enforcement Timelines:</strong> Data stamps regulate deadlines, escalating tickets dynamically when resolution times approach breach levels.</li>
                </ul>
              </div>
            </section>

            {/* Clause 4: Cryptographic Ledger Retention */}
            <section id="retention" className="glass gold-border rounded-[2rem] p-8 shadow-lg relative overflow-hidden text-left bg-white/[0.01]">
              <div className="absolute top-2 left-4 text-[7px] font-mono tracking-widest text-slate-500 uppercase">[SECTION_04]</div>
              <h2 className="text-xl font-black uppercase text-[#D4AF37] tracking-tight mb-4 pt-2 font-mono flex items-center gap-2">
                <Globe className="w-5 h-5 text-[#D4AF37]" />
                4. CRYPTOGRAPHIC LEDGER RETENTION
              </h2>
              <div className="space-y-4 font-mono text-[10px] text-slate-400 leading-relaxed uppercase">
                <p>
                  To secure municipal transparency, every resolved ticket is permanently hashed and recorded as a sovereign block in the citizen registry.
                </p>
                <p>
                  This consensus log guarantees that officers are held accountable for resolutions and prevents the manipulation of performance compliance indexes.
                </p>
              </div>
            </section>

            {/* Clause 5: Citizen Sovereignty Rights */}
            <section id="rights" className="glass gold-border rounded-[2rem] p-8 shadow-lg relative overflow-hidden text-left bg-white/[0.01]">
              <div className="absolute top-2 left-4 text-[7px] font-mono tracking-widest text-slate-500 uppercase">[SECTION_05]</div>
              <h2 className="text-xl font-black uppercase text-[#D4AF37] tracking-tight mb-4 pt-2 font-mono flex items-center gap-2">
                <Fingerprint className="w-5 h-5 text-[#D4AF37]" />
                5. CITIZEN SOVEREIGNTY RIGHTS
              </h2>
              <div className="space-y-4 font-mono text-[10px] text-slate-400 leading-relaxed uppercase">
                <p>
                  Under institutional governance protocols, citizens possess full ownership over their telemetry records. You retain the right to:
                </p>
                <ul className="list-disc list-inside space-y-2 border border-white/5 p-4 rounded-xl bg-black/40">
                  <li>Request complete extracts of submitted spatial coordinates.</li>
                  <li>Rectify errors in credibility scores and reputation tiers.</li>
                  <li>Request deletion of technical system metadata (subject to municipal audit closures).</li>
                </ul>
              </div>
            </section>

            {/* Clause 6: Attestation Closure (Virtual Signature consensus) */}
            <section id="compliance" className="glass gold-border rounded-[2rem] p-8 shadow-lg relative overflow-hidden text-left bg-white/[0.01] border-emerald-500/25">
              <div className="absolute top-2 left-4 text-[7px] font-mono tracking-widest text-emerald-400 uppercase">[SECTION_06 // ATTATION_SEAL]</div>
              <h2 className="text-xl font-black uppercase text-emerald-400 tracking-tight mb-4 pt-2 font-mono flex items-center gap-2">
                <FileSignature className="w-5 h-5 text-emerald-400" />
                6. COMPLIANCE CONSENSUS & SIGNATURE
              </h2>
              
              <div className="space-y-6 font-mono text-[10px] text-slate-400 leading-relaxed uppercase">
                <p>
                  Restoring ancient heritage symmetry requires structured trust. By virtually signing this document, you attet that you authorize CleanSight to classify spatial metadata to maintain municipal dignity.
                </p>

                {/* Virtual Signature Attestation form */}
                <div className="bg-black/50 border border-white/5 rounded-2xl p-6 relative overflow-hidden">
                  <div className="absolute top-2 right-4 text-[6px] text-slate-500 uppercase">[SECURE_LEDGER_SIGN]</div>
                  
                  <AnimatePresence mode="wait">
                    {!isSigned ? (
                      <motion.form 
                        key="signature-form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onSubmit={handleSignProtocol} 
                        className="space-y-4"
                      >
                        <div className="space-y-1.5">
                          <label className="text-[8px] font-black text-slate-500 uppercase block">ENTER CITIZEN HANDLE TO SIGN CONSENT</label>
                          <input 
                            type="text" 
                            placeholder="e.g. Guardian_Lotus_07"
                            required
                            disabled={isSigning}
                            value={citizenId}
                            onChange={(e) => setCitizenId(e.target.value)}
                            className="w-full bg-[#050508] border border-[#D4AF37]/15 rounded-xl px-4 py-3 outline-none text-[10px] placeholder-slate-700 text-white font-mono uppercase focus:border-[#D4AF37]/40 transition-colors"
                          />
                        </div>

                        <button 
                          type="submit"
                          disabled={isSigning}
                          className="w-full py-3 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white rounded-xl font-black text-[9px] uppercase tracking-widest shadow-[0_0_15px_rgba(16,185,129,0.15)] transition-all cursor-pointer flex justify-center items-center gap-2"
                        >
                          {isSigning ? (
                            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <Fingerprint className="w-3.5 h-3.5" />
                          )}
                          {isSigning ? "SYNCRONIZING LEDGER BLOCKS..." : "ATTEST DATA CONSENT PROTOCOL"}
                        </button>
                      </motion.form>
                    ) : (
                      <motion.div 
                        key="signature-stamp"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex flex-col items-center justify-center py-6 text-center space-y-4"
                      >
                        <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                          <Check className="w-6 h-6 animate-pulse" />
                        </div>
                        
                        <div>
                          <div className="text-xs font-black text-white">ATTESTATION SECURELY HASHED</div>
                          <div className="text-[8px] text-slate-500 uppercase tracking-widest mt-1">HOLDER: {citizenId.toUpperCase()}</div>
                        </div>

                        {/* Interactive digital stamp block */}
                        <div className="border-2 border-dashed border-emerald-500/30 px-6 py-2.5 rounded-xl text-emerald-400 font-bold uppercase text-[9px] tracking-widest rotate-[-2deg] shadow-[0_0_15px_rgba(16,185,129,0.1)]">
                          [PROTOCOL_CONSENT_SYNCED_2026]
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Real-time sync logs inside signing */}
                  {signingLog.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-white/5 space-y-1.5 text-left font-mono text-[7px] text-slate-500">
                      {signingLog.map((log, idx) => (
                        <div key={idx} className="flex gap-2">
                          <span className="text-[#D4AF37] shrink-0">&gt;&gt;</span>
                          <span className={log.includes('SIGNED') || log.includes('COMPLETED') ? 'text-emerald-400 font-bold' : 'text-slate-500'}>{log}</span>
                        </div>
                      ))}
                    </div>
                  )}

                </div>
              </div>
            </section>

          </div>

        </div>

      </main>

      <Footer />
    </div>
  )
}
