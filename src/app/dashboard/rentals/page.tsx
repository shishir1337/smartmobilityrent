"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Calendar } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

/* ========================================
   Mock Data & Types
   ======================================== */

type TabKey = "active" | "history";
type RentalStatus = "pending" | "approved" | "out_for_delivery" | "delivered" | "active" | "extension_requested" | "overdue" | "returned" | "cancelled";

interface Rental {
    id: string;
    booking_number: string;
    product: {
        name: string;
        category: { name: string } | null;
        image_url?: string;
    } | null;
    status: RentalStatus;
    pickup_type: string;
    start_time: string | null;
    end_time: string | null;
    total_amount: number;
}

const statusConfig: Record<
    RentalStatus,
    { label: string; bg: string; text: string }
> = {
    pending: { label: "Pending", bg: "bg-yellow-100", text: "text-yellow-700" },
    approved: { label: "Approved", bg: "bg-blue-100", text: "text-blue-700" },
    out_for_delivery: { label: "Out for Delivery", bg: "bg-blue-100", text: "text-blue-700" },
    delivered: { label: "Delivered", bg: "bg-green-100", text: "text-green-700" },
    active: { label: "Active", bg: "bg-[#E6F4F1]", text: "text-[#00A78E]" },
    extension_requested: { label: "Extension Requested", bg: "bg-yellow-100", text: "text-yellow-700" },
    overdue: { label: "Overdue", bg: "bg-red-100", text: "text-red-700" },
    returned: { label: "Completed", bg: "bg-surface-100", text: "text-surface-600" },
    cancelled: { label: "Cancelled", bg: "bg-surface-100", text: "text-surface-600" },
};

/* ========================================
   Rentals Dashboard
   ======================================== */

export default function RentalsPage() {
    const [rentals, setRentals] = useState<Rental[]>([]);
    const [loading, setLoading] = useState(true);
    const supabase = createClient();

    useEffect(() => {
        let channel: ReturnType<typeof supabase.channel>;

        const fetchRentals = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) {
                setLoading(false);
                return;
            }

            const { data, error } = await supabase
                .from("bookings")
                .select(`
                    id,
                    booking_number,
                    status,
                    pickup_type,
                    start_time,
                    end_time,
                    total_amount,
                    product:products (
                        name,
                        category:categories (name)
                    )
                `)
                .eq("customer_id", user.id)
                .order("created_at", { ascending: false });

            if (!error && data) {
                setRentals(data as unknown as Rental[]);
            }
            // Add some mock data if empty for demo purposes of the mockup
            if (!data || data.length === 0) {
                setRentals([
                    {
                        id: "mock-1",
                        booking_number: "BK-1",
                        product: { name: "Foldable Wheelchair", category: { name: "Wheelchairs" } },
                        status: "active",
                        pickup_type: "airport",
                        start_time: "2024-05-26T10:00:00Z",
                        end_time: "2024-05-28T10:00:00Z",
                        total_amount: 160
                    },
                    {
                        id: "mock-2",
                        booking_number: "BK-2",
                        product: { name: "Electric Scooter", category: { name: "Scooters" } },
                        status: "returned",
                        pickup_type: "hotel",
                        start_time: "2023-11-26T10:00:00Z",
                        end_time: "2023-11-28T10:00:00Z",
                        total_amount: 300
                    }
                ]);
            }
            setLoading(false);

            channel = supabase
                .channel(`bookings_updates`)
                .on(
                    "postgres_changes",
                    {
                        event: "UPDATE",
                        schema: "public",
                        table: "bookings",
                        filter: `customer_id=eq.${user.id}`
                    },
                    (payload) => {
                        setRentals((prev) =>
                            prev.map((rental) =>
                                rental.id === payload.new.id
                                    ? { ...rental, ...payload.new }
                                    : rental
                            )
                        );
                    }
                )
                .subscribe();
        };

        fetchRentals();

        return () => {
            if (channel) supabase.removeChannel(channel);
        };
    }, [supabase]);

    const formatDate = (dateString: string | null) => {
        if (!dateString) return "";
        return new Date(dateString).toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        });
    };

    return (
        <div className="min-h-screen bg-surface-50 font-sans pb-24">
            <div className="max-w-4xl mx-auto px-4 md:px-8 py-6 md:py-10">
                {/* Page Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <Link href="/profile" className="inline-flex items-center text-sm font-semibold text-surface-500 hover:text-[#00479A] mb-2 transition-colors">
                            <ArrowLeft className="w-4 h-4 mr-1.5" />
                            Back to Profile
                        </Link>
                        <h1 className="text-2xl md:text-3xl font-extrabold text-[#00479A] tracking-tight">Active Rentals</h1>
                    </div>
                </div>

                {/* Content List */}
                <div className="space-y-5">
                    {loading ? (
                        <div className="flex justify-center py-20">
                            <div className="w-8 h-8 border-4 border-primary-200 border-t-[#00479A] rounded-full animate-spin"></div>
                        </div>
                    ) : rentals.length === 0 ? (
                        <div className="text-center py-16 text-surface-500 font-medium">
                            No rentals found.
                        </div>
                    ) : (
                        rentals.map((rental) => {
                            const config = statusConfig[rental.status] || { label: rental.status, bg: "bg-surface-100", text: "text-surface-600" };

                            // Fake image assignment based on name for demo UI matching
                            const isWheelchair = rental.product?.name?.toLowerCase().includes("wheelchair");
                            const imageUrl = isWheelchair
                                ? "/images/products/wheelchair-1.jpg"
                                : "https://i.imgur.com/39hN7hG.png"; // Placeholder

                            return (
                                <div
                                    key={rental.id}
                                    className="bg-white rounded-2xl overflow-hidden shadow-sm border border-surface-200 hover:shadow-md transition-shadow duration-300"
                                >
                                    <div className="flex flex-col md:flex-row p-5 md:p-6 gap-5">
                                        {/* Product Image */}
                                        <div className="w-full md:w-32 h-32 md:h-auto shrink-0 bg-surface-50/50 border border-surface-100 rounded-xl flex items-center justify-center p-3">
                                            <div className="relative w-full h-full min-h-[80px]">
                                                <Image
                                                    src={imageUrl}
                                                    alt={rental.product?.name || "Product"}
                                                    fill
                                                    className="object-contain mix-blend-darken drop-shadow-sm"
                                                />
                                            </div>
                                        </div>

                                        {/* Info */}
                                        <div className="flex-1 flex flex-col justify-center gap-1.5">
                                            <div className="flex items-start justify-between">
                                                <h3 className="text-lg font-bold text-surface-900 leading-tight">
                                                    {rental.product?.name || "Unknown Product"}
                                                </h3>
                                                <span className={`text-[10px] md:text-xs font-bold px-3 py-1.5 rounded-md uppercase tracking-wider whitespace-nowrap ${config.bg} ${config.text} ml-3`}>
                                                    {config.label}
                                                </span>
                                            </div>
                                            <p className="text-sm font-semibold text-surface-500 flex items-center gap-1.5">
                                                <Calendar className="w-4 h-4 text-[#FF7500]" />
                                                {formatDate(rental.start_time)} <span className="text-surface-300 mx-1">→</span> {formatDate(rental.end_time)}
                                            </p>
                                            <p className="text-sm font-bold text-[#00479A] mt-1">
                                                Total: QAR {rental.total_amount}
                                            </p>
                                        </div>

                                        {/* Active Rental Actions */}
                                        {(rental.status === "active" || rental.status === "approved" || rental.status === "delivered" || rental.status === "pending") && (
                                            <div className="flex flex-col justify-center md:items-end md:pl-6 md:border-l border-surface-100 mt-4 md:mt-0 pt-4 md:pt-0 border-t md:border-t-0">
                                                <Link href={`/dashboard/rentals/${rental.id}/extend`} className="w-full md:w-auto">
                                                    <button className="w-full md:w-auto px-6 bg-[#FF7500] hover:bg-[#E66900] text-white font-bold py-3 md:py-2.5 rounded-xl text-sm shadow-sm transition-all focus:ring-2 focus:ring-[#FF7500]/50 active:scale-[0.98]">
                                                        Extend Rental
                                                    </button>
                                                </Link>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>
            </div>
        </div>
    );
}
