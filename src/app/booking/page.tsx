"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, ChevronDown, PlaneTakeoff, Info } from "lucide-react";

export default function BookingPage() {
    const [airport, setAirport] = useState("Hamad International Airport");
    const [terminal, setTerminal] = useState("Terminal 1");
    const [arrivalDate, setArrivalDate] = useState("26 May 2024");
    const [arrivalTime, setArrivalTime] = useState("10:30 AM");
    const [flightNumber, setFlightNumber] = useState("QR 1234");

    return (
        <div className="min-h-screen bg-surface-50 flex flex-col font-sans pb-32 md:pb-16">
            <div className="max-w-2xl mx-auto w-full px-5 md:px-8 pt-8 md:pt-12">

                {/* Header elements */}
                <div className="mb-8">
                    <Link href="/products/1" className="inline-flex items-center text-sm font-semibold text-surface-500 hover:text-[#00479A] mb-4 transition-colors">
                        <ArrowLeft className="w-4 h-4 mr-1.5" />
                        Back to Product
                    </Link>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center shrink-0">
                            <PlaneTakeoff className="w-5 h-5 text-[#FF7500]" />
                        </div>
                        <div>
                            <h1 className="text-2xl md:text-3xl font-extrabold text-[#00479A] tracking-tight">Airport Pickup</h1>
                            <p className="text-sm font-medium text-surface-500 mt-1">Provide your arrival details for our delivery team.</p>
                        </div>
                    </div>
                </div>

                {/* Form Container */}
                <div className="bg-white rounded-3xl shadow-sm border border-surface-200 p-6 md:p-8 space-y-6">

                    {/* Info Alert */}
                    <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex gap-3 text-sm font-medium text-[#00479A]">
                        <Info className="w-5 h-5 text-[#00479A] shrink-0" />
                        <p>Our agent will meet you directly at the Arrivals Hall holding a clear sign with your name.</p>
                    </div>

                    {/* Select Airport & Terminal Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                        <div>
                            <label className="block text-xs font-bold text-surface-700 uppercase tracking-wider mb-2">Select Airport</label>
                            <div className="relative">
                                <select
                                    value={airport}
                                    onChange={(e) => setAirport(e.target.value)}
                                    className="w-full border-2 border-surface-200 focus:border-[#00479A] focus:ring-0 rounded-xl p-3.5 text-sm text-surface-900 appearance-none bg-surface-50 hover:bg-white font-semibold transition-all outline-none"
                                >
                                    <option value="Hamad International Airport">Hamad International Airport</option>
                                    <option value="Doha International Airport">Doha International Airport</option>
                                </select>
                                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400 pointer-events-none" />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-surface-700 uppercase tracking-wider mb-2">Select Terminal</label>
                            <div className="relative">
                                <select
                                    value={terminal}
                                    onChange={(e) => setTerminal(e.target.value)}
                                    className="w-full border-2 border-surface-200 focus:border-[#00479A] focus:ring-0 rounded-xl p-3.5 text-sm text-surface-900 appearance-none bg-surface-50 hover:bg-white font-semibold transition-all outline-none"
                                >
                                    <option value="Terminal 1">Terminal 1</option>
                                    <option value="Terminal 2">Terminal 2</option>
                                </select>
                                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400 pointer-events-none" />
                            </div>
                        </div>
                    </div>

                    {/* Arrival Date & Time Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                        <div>
                            <label className="block text-xs font-bold text-surface-700 uppercase tracking-wider mb-2">Arrival Date</label>
                            <div className="relative">
                                <input
                                    type="text"
                                    value={arrivalDate}
                                    onChange={(e) => setArrivalDate(e.target.value)}
                                    className="w-full border-2 border-surface-200 focus:border-[#00479A] focus:ring-0 rounded-xl p-3.5 pr-11 text-sm text-surface-900 bg-surface-50 hover:bg-white font-semibold transition-all outline-none"
                                />
                                <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400 pointer-events-none" />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-surface-700 uppercase tracking-wider mb-2">Arrival Time</label>
                            <div className="relative">
                                <input
                                    type="text"
                                    value={arrivalTime}
                                    onChange={(e) => setArrivalTime(e.target.value)}
                                    className="w-full border-2 border-surface-200 focus:border-[#00479A] focus:ring-0 rounded-xl p-3.5 pr-11 text-sm text-surface-900 bg-surface-50 hover:bg-white font-semibold transition-all outline-none"
                                />
                                <Clock className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400 pointer-events-none" />
                            </div>
                        </div>
                    </div>

                    {/* Flight Number */}
                    <div>
                        <label className="block text-xs font-bold text-surface-700 uppercase tracking-wider mb-2 flex items-center justify-between">
                            Flight Number
                            <span className="text-surface-400 font-medium text-[10px] lowercase tracking-normal">Optional</span>
                        </label>
                        <div className="relative">
                            <input
                                type="text"
                                value={flightNumber}
                                onChange={(e) => setFlightNumber(e.target.value)}
                                className="w-full border-2 border-surface-200 focus:border-[#00479A] focus:ring-0 rounded-xl p-3.5 text-sm text-surface-900 bg-surface-50 hover:bg-white font-semibold transition-all outline-none"
                                placeholder="e.g. QR 1234"
                            />
                        </div>
                    </div>

                    {/* Desktop Button Placeholder (Inside Form) */}
                    <div className="hidden md:block pt-4">
                        <Link href="/dashboard/rentals" className="flex items-center justify-center w-full bg-[#FF7500] hover:bg-[#E66900] text-white font-extrabold text-base py-4 rounded-xl shadow-lg transition-transform hover:-translate-y-0.5 active:scale-[0.98]">
                            Confirm Booking Details
                        </Link>
                    </div>

                </div>
            </div>

            {/* Mobile Bottom Confirm Booking Button */}
            <div className="md:hidden fixed bottom-0 left-0 right-0 p-4 bg-white/95 backdrop-blur-xl border-t border-surface-200 z-40 pb-safe shadow-[0_-10px_40px_rgba(0,0,0,0.08)]">
                <Link href="/dashboard/rentals" className="block w-full text-center bg-[#FF7500] hover:bg-[#E66900] text-white font-bold py-4 rounded-xl shadow-lg transition-colors">
                    Confirm Booking
                </Link>
            </div>
        </div>
    );
}
