"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Phone, Menu, X } from "lucide-react";
import { SearchOverlay } from "./search-overlay";

export function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <>
            <header className="sticky top-0 z-40 bg-[#00479A] shadow-md border-b-2 border-[#FF7500]">
                <div className="pt-safe">
                    <div className="flex flex-wrap items-center justify-between px-4 lg:px-8 h-14 md:h-16 max-w-7xl mx-auto">

                        {/* Mobile Menu Toggle & Brand */}
                        <div className="flex items-center gap-3">
                            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2 -ml-2 text-white hover:text-[#FF7500] transition-colors">
                                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                            </button>
                            <Link href="/" className="text-xl md:text-2xl font-extrabold tracking-tight text-white flex items-center gap-1">
                                Smart <span className="text-[#FF7500]">Mobility</span>
                            </Link>
                        </div>

                        {/* Navigation Links - Desktop */}
                        <nav className="hidden md:flex items-center gap-8 text-[13px] font-bold text-blue-100">
                            <Link href="/" className="hover:text-white transition-colors">Home</Link>
                            <Link href="/categories" className="hover:text-white transition-colors">Rent Equipment</Link>
                            <Link href="/shop" className="hover:text-white transition-colors">Shop</Link>
                            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
                            <Link href="/about" className="hover:text-white transition-colors">About Us</Link>
                        </nav>

                        {/* Contact Info Desktop */}
                        <div className="hidden md:flex items-center gap-5 text-white font-bold text-[13px]">
                            <a href="mailto:info@smartmobility.rent" className="flex items-center gap-2 hover:text-[#FF7500] transition-colors bg-white/10 px-3 py-1.5 rounded-full">
                                <Mail className="w-3.5 h-3.5" />
                                <span>info@smartmobility.rent</span>
                            </a>
                            <a href="https://wa.me/9743115700" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:bg-[#e66900] transition-colors bg-[#FF7500] px-4 py-1.5 rounded-full shadow-sm">
                                <Phone className="w-3.5 h-3.5" />
                                <span>+974 3115700</span>
                            </a>
                        </div>

                        {/* Mobile Contact Quick Link */}
                        <div className="md:hidden flex items-center">
                            <a href="https://wa.me/9743115700" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-white bg-[#FF7500] px-3 py-1.5 rounded-full text-xs font-bold shadow-sm active:scale-95 transition-transform">
                                <Phone className="w-3.5 h-3.5" />
                                Call
                            </a>
                        </div>
                    </div>

                    {/* Mobile Menu Dropdown */}
                    {mobileMenuOpen && (
                        <nav className="md:hidden flex flex-col px-4 pb-4 space-y-4 bg-[#003470] text-blue-50 font-bold border-t border-white/10 pt-4 shadow-inner">
                            <Link href="/" onClick={() => setMobileMenuOpen(false)} className="hover:text-white hover:translate-x-1 transition-all">Home</Link>
                            <Link href="/categories" onClick={() => setMobileMenuOpen(false)} className="hover:text-white hover:translate-x-1 transition-all">Rent Equipment</Link>
                            <Link href="/shop" onClick={() => setMobileMenuOpen(false)} className="hover:text-white hover:translate-x-1 transition-all">Shop</Link>
                            <Link href="/blog" onClick={() => setMobileMenuOpen(false)} className="hover:text-white hover:translate-x-1 transition-all">Blog</Link>
                            <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="hover:text-white hover:translate-x-1 transition-all">About Us</Link>

                            <div className="pt-2 border-t border-white/10 flex flex-col gap-3">
                                <a href="mailto:info@smartmobility.rent" className="flex items-center gap-2 text-white mt-1">
                                    <Mail className="w-4 h-4 text-[#FF7500]" />
                                    <span>info@smartmobility.rent</span>
                                </a>
                            </div>
                        </nav>
                    )}
                </div>
            </header>
        </>
    );
}
