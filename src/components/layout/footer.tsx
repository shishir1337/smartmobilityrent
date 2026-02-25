"use client";

import Link from "next/link";
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, ChevronRight } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-[#002f66] text-white pt-16 pb-24 md:pb-12 border-t-4 border-[#FF7500]">
            <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-24">
                {/* Top Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

                    {/* Brand & Intro */}
                    <div className="space-y-4">
                        <h2 className="text-2xl font-extrabold tracking-tight text-white mb-4">
                            Smart <span className="text-[#FF7500]">Mobility</span>
                        </h2>
                        <p className="text-blue-100/80 text-sm leading-relaxed font-medium">
                            Qatar's premier platform for premium medical, baby, and mobility equipment rentals. Delivered directly to your airport, hotel, or home.
                        </p>
                        <div className="flex gap-4 pt-2">
                            <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#FF7500] hover:text-white transition-all">
                                <Facebook className="w-4 h-4" />
                            </a>
                            <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#FF7500] hover:text-white transition-all">
                                <Instagram className="w-4 h-4" />
                            </a>
                            <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#FF7500] hover:text-white transition-all">
                                <Twitter className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-base font-bold text-white mb-5">Quick Links</h3>
                        <ul className="space-y-3">
                            {[
                                { name: "About Us", href: "/about" },
                                { name: "Rent Equipment", href: "/categories" },
                                { name: "Shop Essentials", href: "/shop" },
                                { name: "Travel Blog", href: "/blog" },
                                { name: "Contact Support", href: "/contact" }
                            ].map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="text-sm text-blue-100/70 hover:text-[#FF7500] transition-colors flex items-center gap-2 group">
                                        <ChevronRight className="w-3 h-3 text-[#FF7500] opacity-0 group-hover:opacity-100 transition-opacity -ml-5 group-hover:ml-0" />
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Popular Categories */}
                    <div>
                        <h3 className="text-base font-bold text-white mb-5">Categories</h3>
                        <ul className="space-y-3">
                            {[
                                "Wheelchairs",
                                "Patient Lifters",
                                "Medical Beds",
                                "Mobility Scooters",
                                "Baby Gear",
                                "Oxygen Machines"
                            ].map((cat) => (
                                <li key={cat}>
                                    <Link href="/categories" className="text-sm text-blue-100/70 hover:text-white transition-colors">
                                        {cat}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Information */}
                    <div>
                        <h3 className="text-base font-bold text-white mb-5">Get in Touch</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-[#FF7500] shrink-0 mt-0.5" />
                                <span className="text-sm text-blue-100/80">West Bay, Doha, State of Qatar, PO Box 1234</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="w-5 h-5 text-[#FF7500] shrink-0" />
                                <a href="tel:+9743115700" className="text-sm text-blue-100/80 hover:text-white transition-colors">+974 3115700</a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-[#FF7500] shrink-0" />
                                <a href="mailto:info@smartmobility.rent" className="text-sm text-blue-100/80 hover:text-white transition-colors">info@smartmobility.rent</a>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-blue-100/50 font-medium">
                        &copy; {new Date().getFullYear()} Smart Mobility Rental Services. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        <Link href="/terms" className="text-xs text-blue-100/50 hover:text-white transition-colors">Terms of Service</Link>
                        <Link href="/privacy" className="text-xs text-blue-100/50 hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="/refunds" className="text-xs text-blue-100/50 hover:text-white transition-colors">Refund Policy</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
