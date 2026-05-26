"use client"

import { useState, useRef, useEffect } from "react"
import dynamic from "next/dynamic"
import { maduraiWards } from "@/data/maduraiWards"
import { motion, AnimatePresence } from "framer-motion"
import { 
  UploadCloud, 
  FileImage, 
  ShieldAlert, 
  Cpu, 
  Sparkles, 
  MapPin, 
  CheckCircle, 
  Crosshair, 
  RefreshCw, 
  Terminal,
  Activity,
  CheckCircle2,
  FileCheck
} from "lucide-react"

const LocationPicker = dynamic(
    () => import("./LocationPicker").then((m) => m.LocationPicker),
    { ssr: false }
)

export function ReportForm({ user, onReportSubmitted }: any) {
    const [category, setCategory] = useState("")
    const [severity, setSeverity] = useState("Low")
    const [ward, setWard] = useState("")
    const [location, setLocation] = useState<any>(null)
    const [image, setImage] = useState<File | null>(null)
    const [imagePreview, setImagePreview] = useState<string | null>(null)
    const [beforeAfter, setBeforeAfter] = useState(false)
    const [loading, setLoading] = useState(false)
    
    // Interactive success state
    const [showSuccessScreen, setShowSuccessScreen] = useState(false)
    
    // Terminal diagnostic lines
    const [terminalLogs, setTerminalLogs] = useState<string[]>([
      "READY: Establish municipal triage link...",
      "SYSTEM: Waiting for evidentiary telemetry inputs."
    ])

    // Drag-and-drop states
    const [dragActive, setDragActive] = useState(false)
    const fileInputRef = useRef<HTMLInputElement>(null)

    // Handle logs ticker
    const addLogLine = (line: string) => {
      setTerminalLogs(prev => [...prev.slice(-4), `[${new Date().toLocaleTimeString()}] ${line}`])
    }

    // Reacting to form inputs to build immersive terminal output
    useEffect(() => {
      if (category) {
        addLogLine(`ANOMALY RESOLUTION: Category set to ${category.toUpperCase()}`)
      }
    }, [category])

    useEffect(() => {
      if (ward) {
        const selectedWardName = maduraiWards.find(w => w.number.toString() === ward)?.name || ""
        addLogLine(`GEOGRAPHIC MAPPING: Locked to Ward ${ward} (${selectedWardName.toUpperCase()})`)
      }
    }, [ward])

    useEffect(() => {
      if (severity) {
        addLogLine(`THREAT ASSESSMENT: Severity calibrated to [${severity.toUpperCase()}]`)
      }
    }, [severity])

    useEffect(() => {
      if (location) {
        addLogLine(`COORDINATES ACQUIRED: GPS Lat ${location.lat.toFixed(5)} | Lng ${location.lng.toFixed(5)}`)
      }
    }, [location])

    // File selection handler
    const handleFile = (file: File) => {
      if (file && file.type.startsWith("image/")) {
        setImage(file)
        const previewUrl = URL.createObjectURL(file)
        setImagePreview(previewUrl)
        addLogLine(`INGESTION ACTIVE: Loaded visual evidence [${file.name}]`)
        addLogLine(`AI SCANNER: Analyzing pixels for structural municipal non-compliance...`)
      } else {
        addLogLine("ERROR: Invalid file type. Visual evidence must be an image.")
      }
    }

    const handleDrag = (e: React.DragEvent) => {
      e.preventDefault()
      e.stopPropagation()
      if (e.type === "dragenter" || e.type === "dragover") {
        setDragActive(true)
      } else if (e.type === "dragleave") {
        setDragActive(false)
      }
    }

    const handleDrop = (e: React.DragEvent) => {
      e.preventDefault()
      e.stopPropagation()
      setDragActive(false)
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        handleFile(e.dataTransfer.files[0])
      }
    }

    const triggerBrowse = () => {
      fileInputRef.current?.click()
    }

    const handleSubmit = async (e?: React.FormEvent) => {
        if (e) e.preventDefault()

        if (!user) return
        if (!category || !ward || !location || !image) {
            addLogLine("CRITICAL FAILURE: Attempted transmission without complete sensors logs.")
            alert("Please complete all fields including uploading an image")
            return
        }

        try {
            setLoading(true)
            addLogLine("TRANSMITTING: Establishing smart ledger consensus with municipal grids...")

            // 1️⃣ Dynamic Local Preview Generation (Instant and Offline-ready)
            const imageUrl = imagePreview || URL.createObjectURL(image)

            // 2️⃣ Calculate points locally
            let points = 20 // valid report base
            if (severity === "High") points += 15
            if (severity === "Critical") points += 25
            if (beforeAfter) points += 10

            // 3️⃣ Construct local simulated report payload
            const reportPayload = {
                category,
                severity,
                ward,
                location: {
                    lat: Number(location.lat),
                    lng: Number(location.lng)
                },
                imageUrl,
                status: "Pending",
                pointsAwarded: points
            }

            console.log("CleanSight Simulated Submission:", reportPayload)

            // Simulated wait for military-grade network encryption
            await new Promise(resolve => setTimeout(resolve, 1500))

            // 4️⃣ Trigger local parent updates (Points, Stats, Elite Record log in dashboard)
            if (onReportSubmitted) {
                onReportSubmitted(reportPayload)
            }

            addLogLine(`CONSENSUS CLEAR: Transaction registered under block CS-${Math.floor(100000 + Math.random() * 900000)}!`)
            
            // Show premium success screen
            setShowSuccessScreen(true)

            // Reset form states
            setImage(null)
            setImagePreview(null)
            setCategory("")
            setWard("")
            setSeverity("Low")
            setLocation(null)
            setBeforeAfter(false)
        } catch (error: any) {
            console.error("FULL SUBMIT ERROR:", error)
            addLogLine(`CRITICAL ERROR: Transaction rejected. Reason: ${error?.message || "Grid timeout"}`)
            alert(
                error?.message || "Something went wrong while submitting"
            )
        } finally {
            setLoading(false)
        }
    }

    return (
        <section className="bg-transparent p-0 space-y-5 font-mono text-[10px] relative z-10 text-left">
            
            <AnimatePresence mode="wait">
              {!showSuccessScreen ? (
                <motion.div
                  key="upload-terminal"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-5"
                >
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <h3 className="text-xs font-black uppercase text-[#00F0FF] tracking-tight flex items-center gap-2 filter drop-shadow-[0_0_8px_rgba(0,240,255,0.4)]">
                      <Cpu className="w-4 h-4 text-[#00F0FF] animate-pulse" />
                      TACTICAL ANOMALY UPLOAD PORTAL
                    </h3>
                    <span className="text-[7.5px] bg-[#00F0FF]/15 border border-[#00F0FF]/20 text-[#00F0FF] px-2 py-0.5 rounded uppercase font-black tracking-widest">
                      INGESTION ENGINE ACTIVE
                    </span>
                  </div>

                  {/* Holographic Drag-and-drop Image Area */}
                  <div className="space-y-2">
                    <p className="text-[8px] text-slate-500 font-bold uppercase tracking-wider">
                      Attach Sensor Evidence Telemetry (+10 XP evidentiary multiplier)
                    </p>

                    <div 
                      onDragEnter={handleDrag}
                      onDragOver={handleDrag}
                      onDragLeave={handleDrag}
                      onDrop={handleDrop}
                      onClick={triggerBrowse}
                      className={`relative h-40 rounded-xl border-2 border-dashed flex flex-col items-center justify-center text-center p-5 transition-all cursor-pointer overflow-hidden ${
                        dragActive 
                          ? 'border-[#00F0FF] bg-[#00F0FF]/5 shadow-[0_0_20px_rgba(0,240,255,0.15)]' 
                          : imagePreview 
                            ? 'border-cyan-500/30 bg-[#050914]' 
                            : 'border-white/10 bg-black/40 hover:border-cyan-500/35 hover:bg-cyan-500/5'
                      }`}
                    >
                      <input 
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            handleFile(e.target.files[0])
                          }
                        }}
                        className="hidden"
                      />

                      {imagePreview ? (
                        <div className="absolute inset-0 w-full h-full flex items-center justify-center">
                          <img 
                            src={imagePreview} 
                            alt="Visual Evidence" 
                            className="w-full h-full object-cover opacity-80"
                          />
                          {/* AI scan animation sweeps up and down */}
                          <div className="absolute inset-0 pointer-events-none overflow-hidden bg-gradient-to-t from-transparent via-cyan-500/5 to-transparent">
                            <motion.div 
                              className="w-full h-[2px] bg-gradient-to-r from-transparent via-[#00F0FF] to-transparent shadow-[0_0_12px_rgba(0,240,255,0.9)]"
                              animate={{ y: [0, 156, 0] }}
                              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                            />
                            <div className="absolute top-2 right-2 bg-[#050914]/90 border border-cyan-500/35 text-cyan-400 font-mono text-[7px] font-black uppercase px-2 py-0.5 rounded shadow-lg flex items-center gap-1.5 animate-pulse">
                              <Activity className="w-3 h-3 text-cyan-400" />
                              <span>AI SCAN ACTIVE: LOCK COMPLY</span>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center space-y-2">
                          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-cyan-400 animate-pulse shadow-[0_0_10px_rgba(6,182,212,0.1)]">
                            <UploadCloud className="w-5 h-5" />
                          </div>
                          <div>
                            <span className="text-[9px] font-black text-slate-200 block">DRAG & DROP EVIDENTIARY SENSORS</span>
                            <span className="text-[7px] text-slate-500 uppercase block mt-0.5 tracking-wider">OR CLICK TO BROWSE LOCAL STORAGE</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Category & Ward Split Selector Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Category Selector */}
                    <div className="space-y-1.5">
                      <label className="text-[8px] text-slate-500 font-bold uppercase tracking-wider">
                        Anomaly Class Category
                      </label>
                      <select
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
                          className="w-full p-3 bg-gradient-to-r from-black to-[#0c1325] border border-white/10 rounded-xl text-slate-300 outline-none text-[9px] focus:border-cyan-500/40 transition-colors font-mono cursor-pointer"
                      >
                          <option value="" className="bg-[#030305] text-slate-500">SELECT ANOMALY CATEGORY</option>
                          <option value="Garbage Overflow" className="bg-[#030305]">GARBAGE OVERFLOW</option>
                          <option value="Drain Blockage" className="bg-[#030305]">DRAIN BLOCKAGE</option>
                          <option value="Illegal Dumping" className="bg-[#030305]">ILLEGAL DUMPING</option>
                      </select>
                    </div>

                    {/* Ward Selector */}
                    <div className="space-y-1.5">
                      <label className="text-[8px] text-slate-500 font-bold uppercase tracking-wider">
                        Municipal sector boundaries
                      </label>
                      <select
                          value={ward}
                          onChange={(e) => setWard(e.target.value)}
                          className="w-full p-3 bg-gradient-to-r from-black to-[#0c1325] border border-white/10 rounded-xl text-slate-300 outline-none text-[9px] focus:border-cyan-500/40 transition-colors font-mono cursor-pointer"
                      >
                          <option value="" className="bg-[#030305] text-slate-500">SELECT SECTOR WARD</option>
                          {maduraiWards.map((ward) => (
                              <option
                                  key={ward.number}
                                  value={ward.number}
                                  className="bg-[#030305]"
                              >
                                  WARD {ward.number} – {ward.name.toUpperCase()}
                              </option>
                          ))}
                      </select>
                    </div>
                  </div>

                  {/* Severity Selector Grid */}
                  <div className="space-y-1.5">
                    <label className="text-[8px] text-slate-500 font-bold uppercase tracking-wider block">
                      Anomaly priority levels (calibrates reputation modifier)
                    </label>
                    <div className="grid grid-cols-4 gap-2">
                        {["Low", "Medium", "High", "Critical"].map((lvl) => (
                            <button
                                type="button"
                                key={lvl}
                                onClick={() => setSeverity(lvl)}
                                className={`py-2 rounded-lg border text-[8.5px] font-black uppercase tracking-wider transition-all cursor-pointer duration-300 ${
                                    severity === lvl
                                        ? lvl === 'Critical' 
                                          ? "bg-red-600 text-white border-red-600 shadow-[0_0_12px_rgba(220,38,38,0.35)]"
                                          : "bg-[#00F0FF] text-black border-[#00F0FF] shadow-[0_0_12px_rgba(0,240,255,0.25)]"
                                        : "border-white/5 bg-black/40 text-slate-400 hover:border-white/15"
                                }`}
                            >
                                {lvl}
                            </button>
                        ))}
                    </div>
                  </div>

                  {/* Dynamic Geolocator Map container */}
                  <div className="space-y-1.5 bg-black/30 border border-white/5 p-3 rounded-xl">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[8px] text-slate-500 font-bold uppercase tracking-wider flex items-center gap-1.5">
                          <MapPin className="w-3 h-3 text-cyan-400 animate-pulse" />
                          Coordinate Geolocation Pinpoint
                        </span>
                        {location && (
                            <span className="text-[8px] text-emerald-450 font-bold font-mono tracking-widest uppercase animate-pulse">
                              GEOMAPPED OK: {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
                            </span>
                        )}
                      </div>

                      <LocationPicker
                          onSelect={(latlng: any) => {
                              console.log("Selected:", latlng)
                              setLocation({
                                  lat: Number(latlng.lat),
                                  lng: Number(latlng.lng),
                              })
                          }}
                      />
                  </div>

                  {/* Before & after attest details */}
                  <label className="flex items-center gap-2.5 cursor-pointer p-3 bg-cyan-950/5 border border-cyan-500/10 rounded-xl transition-all hover:bg-cyan-950/10">
                      <div className="relative flex items-center">
                          <input
                              type="checkbox"
                              className="peer appearance-none w-4 h-4 border border-white/10 rounded bg-black/50 checked:bg-cyan-500 checked:border-cyan-500 transition-all cursor-pointer"
                              checked={beforeAfter}
                              onChange={(e) => setBeforeAfter(e.target.checked)}
                          />
                          <svg
                              className="absolute w-2.5 h-2.5 left-0.5 top-0.5 pointer-events-none opacity-0 peer-checked:opacity-100 text-black shrink-0"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="3.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                          >
                              <polyline points="20 6 9 17 4 12"></polyline>
                          </svg>
                      </div>

                      <span className="text-slate-300 text-[8px] font-mono leading-none">
                          ATTEST TO SYSTEM: ENTIRE BEFORE & AFTER PHOTOGRAPHIC EVOLVING CONTEXT ATTACHED
                          <span className="text-cyan-400 font-black ml-1.5">
                              (+10 XP Boost)
                          </span>
                      </span>
                  </label>

                  {/* Terminal Diagnostic console feedback box */}
                  <div className="bg-black/90 border border-white/5 rounded-xl p-3 font-mono text-[7.5px] text-slate-400 relative overflow-hidden">
                    <div className="absolute top-1.5 right-3 flex items-center gap-1">
                      <Terminal className="w-3 h-3 text-cyan-400 animate-pulse" />
                      <span className="text-[6px] text-slate-600 font-bold uppercase tracking-widest">ai_scan_matrix</span>
                    </div>
                    <div className="space-y-1 text-left">
                      {terminalLogs.map((log, idx) => (
                        <div key={idx} className={idx === terminalLogs.length - 1 ? 'text-[#00F0FF] font-bold animate-pulse' : 'opacity-70'}>
                          {log}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Submit Command */}
                  <button
                      onClick={handleSubmit}
                      disabled={loading}
                      className="w-full bg-gradient-to-r from-[#00F0FF] via-cyan-500 to-[#00F0FF] hover:from-cyan-500 hover:to-[#00F0FF] text-black py-3 rounded-xl font-black text-[9.5px] uppercase tracking-widest shadow-[0_0_12px_rgba(0,240,255,0.2)] hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all disabled:opacity-50 cursor-pointer duration-300 active:scale-[0.99] flex items-center justify-center gap-1.5"
                  >
                      {loading ? (
                          <>
                            <RefreshCw className="w-3.5 h-3.5 animate-spin text-black" />
                            <span>ESTABLISHING LEDGER CONSENSUS...</span>
                          </>
                      ) : (
                          <>
                            <Activity className="w-3.5 h-3.5 text-black animate-pulse" />
                            <span>TRANSMIT TACTICAL COMPLIANCE DEED</span>
                          </>
                      )}
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="success-screen"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-gradient-to-br from-[#0c1825] to-[#040812] border border-cyan-500/25 p-8 rounded-2xl text-center space-y-4 font-mono shadow-[0_0_40px_rgba(0,240,255,0.15)] flex flex-col items-center justify-center py-10"
                >
                  <div className="w-14 h-14 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shadow-[0_0_15px_rgba(0,240,255,0.2)]">
                    <FileCheck className="w-8 h-8 animate-bounce text-cyan-400" />
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-sm font-black text-white uppercase tracking-tight">AI VERIFIED — IMPACT REGISTERED ⚡</h3>
                    <p className="text-[8.5px] text-slate-400 max-w-sm mx-auto leading-relaxed">
                      Ledger consensus completed. Visual evidentiary anomalies successfully triaged. Streak protection refreshed, XP increments credited.
                    </p>
                  </div>

                  <div className="px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 font-extrabold text-[9px] uppercase tracking-wider rounded-xl inline-block shadow-[0_0_10px_rgba(0,240,255,0.1)]">
                    STREAK SHIELD ARMED • +35 XP ADDED
                  </div>

                  <button
                    onClick={() => setShowSuccessScreen(false)}
                    className="px-5 py-2 bg-white text-black hover:bg-cyan-400 transition-all font-black text-[9px] uppercase tracking-widest rounded-xl cursor-pointer"
                  >
                    Transmit another log
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
        </section>
    )
}