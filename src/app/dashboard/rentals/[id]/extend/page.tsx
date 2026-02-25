"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Clock, CalendarRange } from "lucide-react";

export default function ExtendRentalPage() {
    const [selectedDuration, setSelectedDuration] = useState("daily");

    return (
        <div className="min-h-screen bg-surface-50 pb-32 md:pb-16 flex flex-col font-sans">
            <div className="max-w-xl mx-auto w-full px-5 md:px-8 pt-8 md:pt-12 flex-1">

                {/* Header Container */}
                <div className="mb-8">
                    <Link href="/dashboard/rentals" className="inline-flex items-center text-sm font-semibold text-surface-500 hover:text-[#00479A] mb-4 transition-colors">
                        <ArrowLeft className="w-4 h-4 mr-1.5" />
                        Back to Rentals
                    </Link>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center shrink-0">
                            <Clock className="w-5 h-5 text-[#FF7500]" />
                        </div>
                        <div>
                            <h1 className="text-2xl md:text-3xl font-extrabold text-[#00479A] tracking-tight">Extend Rental</h1>
                            <p className="text-sm font-medium text-surface-500 mt-1">Keep your rental active for longer.</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-3xl shadow-sm border border-surface-200 p-6 md:p-8">
                    {/* Current Rental Summary (Dark Blue Card) */}
                    <div className="bg-[#00479A] text-white p-5 rounded-2xl mb-8 shadow-md">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="bg-white/20 p-2 rounded-lg">
                                <CalendarRange className="w-5 h-5 text-white" />
                            </div>
                            <h2 className="text-lg font-bold">Premium Foldable Wheelchair</h2>
                        </div>
                        <p className="text-sm text-blue-100 font-medium pl-10">Current: 26 May 2024 - 28 May 2024</p>
                    </div>

                    <h3 className="text-xs md:text-sm font-bold text-surface-700 uppercase tracking-wider mb-4">
                        Select Additional Duration
                    </h3>

                    {/* Pricing Grid */}
                    <div className="grid grid-cols-2 gap-3 md:gap-4 mb-8">
                        {[
                            { id: 'hourly', label: 'Hourly', price: '30' },
                            { id: 'daily', label: 'Daily', price: '80' },
                            { id: 'weekly', label: 'Weekly', price: '300' },
                            { id: 'monthly', label: 'Monthly', price: '900' },
                        ].map((dur) => (
                            <button
                                key={dur.id}
                                onClick={() => setSelectedDuration(dur.id)}
                                className={`border-2 rounded-2xl flex flex-col items-center justify-center py-5 transition-all duration-200 ${selectedDuration === dur.id ? 'border-[#00479A] bg-[#00479A]/5 shadow-sm scale-[1.02]' : 'border-surface-200 hover:border-[#00479A]/40 hover:bg-surface-50'}`}
                            >
                                <span className={`text-[11px] md:text-xs font-bold mb-1 uppercase tracking-wide ${selectedDuration === dur.id ? 'text-[#00479A]' : 'text-surface-500'}`}>{dur.label}</span>
                                <span className="text-lg md:text-xl font-extrabold text-surface-900">QAR {dur.price}</span>
                            </button>
                        ))}
                    </div>

                    {/* Desktop Button Placeholder (Inside Form) */}
                    <div className="hidden md:block pt-4 border-t border-surface-100 mt-8">
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-sm font-medium text-surface-500">Extension cost:</span>
                            <span className="text-2xl font-extrabold text-[#00479A]">QAR {selectedDuration === 'hourly' ? '30' : selectedDuration === 'daily' ? '80' : selectedDuration === 'weekly' ? '300' : '900'}</span>
                        </div>
                        <Link href="/dashboard/rentals" className="flex items-center justify-center w-full bg-[#FF7500] hover:bg-[#E66900] text-white font-extrabold text-base py-4 rounded-xl shadow-lg transition-transform hover:-translate-y-0.5 active:scale-[0.98]">
                            Confirm Extension
                        </Link>
                    </div>
                </div>
            </div>

            {/* Mobile Bottom Extend Rental Button */}
            <div className="md:hidden fixed bottom-0 left-0 right-0 p-4 bg-white/95 backdrop-blur-xl border-t border-surface-200 z-40 pb-safe shadow-[0_-10px_40px_rgba(0,0,0,0.08)]">
                <div className="flex items-center justify-between mb-3 px-1">
                    <span className="text-xs font-extrabold text-surface-500 uppercase tracking-widest">{selectedDuration} <span className="lowercase">extension</span></span>
                    <span className="text-xl font-extrabold text-[#00479A]">QAR {selectedDuration === 'hourly' ? '30' : selectedDuration === 'daily' ? '80' : selectedDuration === 'weekly' ? '300' : '900'}</span>
                </div>
                <Link href="/dashboard/rentals" className="block w-full text-center bg-[#FF7500] hover:bg-[#E66900] text-white font-bold py-3.5 rounded-xl shadow-lg shadow-[#FF7500]/20 transition-colors">
                    Confirm Extension
                </Link>
            </div>
        </div>
    );
}
