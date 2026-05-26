import Link from "next/link";
import Image from "next/image";
import logoImg from "../../public/favicon.png";

export function Navbar() {
    return (
        <nav className="fixed top-0 w-full z-50 glass border-b border-primary/20 backdrop-blur-xl">
            <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                <Link href="/login" className="flex items-center gap-3 group">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center group-hover:bg-primary/20 transition-all gold-glow overflow-hidden relative">
                        <Image src={logoImg} alt="CleanSight Logo" fill className="object-contain p-1.5" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xl font-black tracking-tighter uppercase leading-none liquid-gold-text">CleanSight</span>
                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Civic Ops v2.6.1</span>
                    </div>
                </Link>

                <div className="hidden md:flex items-center gap-8 text-[11px] font-black uppercase tracking-widest text-slate-400">
                    <Link href="/" className="hover:text-[#D4AF37] transition-colors hover-glow">Home</Link>
                    <Link href="/vision" className="hover:text-[#D4AF37] transition-colors hover-glow">Vision</Link>
                    <Link href="/impact" className="hover:text-[#D4AF37] transition-colors hover-glow">Impact</Link>
                    <Link href="/diagnostics" className="hover:text-[#D4AF37] transition-colors hover-glow">Diagnostics</Link>
                </div>

                <div className="flex items-center gap-4">
                    <Link href="/login" className="px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest border border-white/10 hover:border-primary/50 hover:bg-primary/10 transition-all text-white">
                        Login
                    </Link>
                    <Link href="/login" className="px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest bg-primary text-black hover:bg-yellow-400 transition-all shadow-[0_0_15px_rgba(212,175,55,0.3)]">
                        Report
                    </Link>
                </div>
            </div>
        </nav>
    );
}
