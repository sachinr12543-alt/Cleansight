"use client"

import { ReactNode } from "react"
import { useRouter } from "next/navigation";

import { HUDNavbar } from "@/components/HUDNavbar"

export default function CitizenLayout({ children }: { children: ReactNode }) {
    const router = useRouter();

    return (
        <div className="min-h-screen bg-[#030305] text-white relative">
            <HUDNavbar />
            {children}
        </div>
    )
}
