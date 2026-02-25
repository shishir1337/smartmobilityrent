"use client";

import { useState } from "react";
import {
    Search,
    Filter,
    ChevronDown,
    MoreVertical,
    Clock,
    Check,
    Truck,
    AlertTriangle,
    X,
    Eye,
    UserPlus,
    RotateCcw,
    FileText,
    Phone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";

/* ========================================
   Mock Data
   ======================================== */

const allBookings = [
    {
        id: "BK-0047",
        customer: "Ahmed Al-Mansoori",
        email: "ahmed@gmail.com",
        phone: "+974 5555 0101",
        product: "Premium Folding Wheelchair",
        pickupType: "hotel",
        location: "Ritz-Carlton, West Bay",
        status: "active",
        startDate: "Mar 15, 2024",
        endDate: "Mar 17, 2024",
        duration: "2 days",
        amount: 140,
        paymentStatus: "paid",
        paymentMethod: "online",
    },
    {
        id: "BK-0046",
        customer: "Sarah Johnson",
        email: "sarah@gmail.com",
        phone: "+974 5555 0202",
        product: "Baby Travel System",
        pickupType: "airport",
        location: "HIA Terminal 1",
        status: "pending",
        startDate: "Mar 16, 2024",
        endDate: "Mar 18, 2024",
        duration: "2 days",
        amount: 70,
        paymentStatus: "pending",
        paymentMethod: "cod",
    },
    {
        id: "BK-0045",
        customer: "Mohammed K.",
        email: "mohammed@gmail.com",
        phone: "+974 5555 0303",
        product: "Medical Hospital Bed",
        pickupType: "home",
        location: "Villa 24, Al Waab",
        status: "out_for_delivery",
        startDate: "Mar 15, 2024",
        endDate: "Mar 22, 2024",
        duration: "1 week",
        amount: 250,
        paymentStatus: "paid",
        paymentMethod: "online",
    },
    {
        id: "BK-0044",
        customer: "Lisa Wang",
        email: "lisa@gmail.com",
        phone: "+974 5555 0404",
        product: "Electric Wheelchair Deluxe",
        pickupType: "hotel",
        location: "Four Seasons, West Bay",
        status: "overdue",
        startDate: "Mar 10, 2024",
        endDate: "Mar 12, 2024",
        duration: "2 days",
        amount: 200,
        paymentStatus: "partial",
        paymentMethod: "online",
    },
    {
        id: "BK-0043",
        customer: "Ali Hassan",
        email: "ali@gmail.com",
        phone: "+974 5555 0505",
        product: "Portable Projector 4K",
        pickupType: "self_collect",
        location: "Al Sadd Branch",
        status: "returned",
        startDate: "Mar 08, 2024",
        endDate: "Mar 09, 2024",
        duration: "1 day",
        amount: 105,
        paymentStatus: "paid",
        paymentMethod: "online",
    },
];

const statusConfig: Record<
    string,
    { label: string; variant: "success" | "warning" | "danger" | "info" | "default"; icon: React.ElementType }
> = {
    pending: { label: "Pending", variant: "warning", icon: Clock },
    approved: { label: "Approved", variant: "info", icon: Check },
    out_for_delivery: { label: "Delivering", variant: "info", icon: Truck },
    active: { label: "Active", variant: "success", icon: Check },
    overdue: { label: "Overdue", variant: "danger", icon: AlertTriangle },
    returned: { label: "Returned", variant: "default", icon: RotateCcw },
    cancelled: { label: "Cancelled", variant: "default", icon: X },
};

const paymentVariant: Record<string, "success" | "warning" | "danger" | "default"> = {
    paid: "success",
    pending: "warning",
    partial: "danger",
    refunded: "default",
};

const tabs = [
    { key: "all", label: "All" },
    { key: "pending", label: "Pending" },
    { key: "active", label: "Active" },
    { key: "overdue", label: "Overdue" },
    { key: "returned", label: "Returned" },
];

export default function AdminBookingsPage() {
    const [activeTab, setActiveTab] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedBooking, setSelectedBooking] = useState<(typeof allBookings)[0] | null>(null);

    const filtered = allBookings.filter((b) => {
        if (activeTab !== "all" && b.status !== activeTab) return false;
        if (searchQuery) {
            const q = searchQuery.toLowerCase();
            return (
                b.id.toLowerCase().includes(q) ||
                b.customer.toLowerCase().includes(q) ||
                b.product.toLowerCase().includes(q)
            );
        }
        return true;
    });

    return (
        <div className="p-4 lg:p-6 max-w-7xl">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <div>
                    <h1 className="text-xl font-bold text-surface-900">Bookings</h1>
                    <p className="text-sm text-surface-500">{allBookings.length} total bookings</p>
                </div>
            </div>

            {/* Search */}
            <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
                <input
                    type="text"
                    placeholder="Search by ID, customer, product..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 text-sm bg-white border-2 border-surface-200 rounded-xl focus:border-primary-500 focus:outline-none min-h-0"
                />
            </div>

            {/* Tabs */}
            <div className="flex gap-1 overflow-x-auto no-scrollbar mb-4">
                {tabs.map(({ key, label }) => {
                    const count = key === "all" ? allBookings.length : allBookings.filter((b) => b.status === key).length;
                    return (
                        <button
                            key={key}
                            onClick={() => setActiveTab(key)}
                            className={`
                flex items-center gap-1.5 px-3.5 py-2 rounded-full whitespace-nowrap
                text-sm font-medium transition-all duration-150 min-h-0 shrink-0
                ${activeTab === key
                                    ? "bg-primary-600 text-white shadow-sm"
                                    : "bg-surface-100 text-surface-600 hover:bg-surface-200"
                                }
              `}
                        >
                            {label}
                            {count > 0 && (
                                <span
                                    className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${activeTab === key ? "bg-white/20" : "bg-surface-200"
                                        }`}
                                >
                                    {count}
                                </span>
                            )}
                        </button>
                    );
                })}
            </div>

            {/* Booking Cards */}
            <div className="space-y-3">
                {filtered.map((booking) => {
                    const config = statusConfig[booking.status];
                    return (
                        <div
                            key={booking.id}
                            className="bg-white rounded-2xl border border-surface-100 overflow-hidden shadow-xs"
                        >
                            <div className="p-4">
                                {/* Top row */}
                                <div className="flex items-start justify-between mb-2.5">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="text-xs text-surface-400 font-mono">
                                                {booking.id}
                                            </span>
                                            <Badge variant={config.variant} size="sm" dot>
                                                {config.label}
                                            </Badge>
                                        </div>
                                        <h3 className="text-sm font-bold text-surface-900">
                                            {booking.customer}
                                        </h3>
                                    </div>
                                    <button
                                        onClick={() => setSelectedBooking(booking)}
                                        className="p-1.5 text-surface-400 hover:bg-surface-100 rounded-lg min-h-0"
                                    >
                                        <Eye className="w-4 h-4" />
                                    </button>
                                </div>

                                {/* Product info */}
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-10 h-10 rounded-xl bg-surface-50 flex items-center justify-center text-surface-300 shrink-0">
                                        <Clock className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-surface-800">{booking.product}</p>
                                        <p className="text-xs text-surface-400">
                                            {booking.duration} • {booking.pickupType.replace("_", " ")} • {booking.location}
                                        </p>
                                    </div>
                                </div>

                                {/* Bottom row */}
                                <div className="flex items-center justify-between text-xs">
                                    <div className="flex items-center gap-3">
                                        <span className="text-surface-400">
                                            {booking.startDate} → {booking.endDate}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Badge variant={paymentVariant[booking.paymentStatus]} size="sm">
                                            {booking.paymentStatus}
                                        </Badge>
                                        <span className="font-bold text-surface-900">
                                            QAR {booking.amount}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Actions */}
                            {(booking.status === "pending" || booking.status === "overdue") && (
                                <div className="flex gap-2 px-4 py-3 bg-surface-50 border-t border-surface-100">
                                    {booking.status === "pending" && (
                                        <>
                                            <Button variant="primary" size="sm" fullWidth icon={<Check className="w-3.5 h-3.5" />}>
                                                Approve
                                            </Button>
                                            <Button variant="outline" size="sm" fullWidth icon={<UserPlus className="w-3.5 h-3.5" />}>
                                                Assign Staff
                                            </Button>
                                            <Button variant="ghost" size="sm" className="!text-red-500 min-h-0 !px-3">
                                                <X className="w-3.5 h-3.5" />
                                            </Button>
                                        </>
                                    )}
                                    {booking.status === "overdue" && (
                                        <>
                                            <Button variant="danger" size="sm" fullWidth icon={<Phone className="w-3.5 h-3.5" />}>
                                                Contact
                                            </Button>
                                            <Button variant="outline" size="sm" fullWidth icon={<FileText className="w-3.5 h-3.5" />}>
                                                Late Fee
                                            </Button>
                                        </>
                                    )}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* ==========================================
          Booking Detail Modal
          ========================================== */}
            <Modal
                isOpen={!!selectedBooking}
                onClose={() => setSelectedBooking(null)}
                title={`Booking ${selectedBooking?.id}`}
            >
                {selectedBooking && (
                    <div className="space-y-4">
                        {/* Customer */}
                        <div>
                            <p className="text-xs text-surface-400 uppercase tracking-wider mb-1">
                                Customer
                            </p>
                            <p className="text-sm font-bold text-surface-900">
                                {selectedBooking.customer}
                            </p>
                            <p className="text-sm text-surface-500">{selectedBooking.email}</p>
                            <p className="text-sm text-surface-500">{selectedBooking.phone}</p>
                        </div>

                        <hr className="border-surface-100" />

                        {/* Product */}
                        <div>
                            <p className="text-xs text-surface-400 uppercase tracking-wider mb-1">
                                Product
                            </p>
                            <p className="text-sm font-bold text-surface-900">
                                {selectedBooking.product}
                            </p>
                        </div>

                        {/* Pickup */}
                        <div>
                            <p className="text-xs text-surface-400 uppercase tracking-wider mb-1">
                                Pickup
                            </p>
                            <p className="text-sm font-medium text-surface-800 capitalize">
                                {selectedBooking.pickupType.replace("_", " ")}
                            </p>
                            <p className="text-sm text-surface-500">
                                {selectedBooking.location}
                            </p>
                        </div>

                        {/* Duration */}
                        <div>
                            <p className="text-xs text-surface-400 uppercase tracking-wider mb-1">
                                Duration
                            </p>
                            <p className="text-sm text-surface-800">
                                {selectedBooking.startDate} → {selectedBooking.endDate} ({selectedBooking.duration})
                            </p>
                        </div>

                        <hr className="border-surface-100" />

                        {/* Payment */}
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-xs text-surface-400 uppercase tracking-wider mb-1">
                                    Payment
                                </p>
                                <p className="text-sm text-surface-600 capitalize">
                                    {selectedBooking.paymentMethod.replace("_", " ")}
                                </p>
                            </div>
                            <div className="text-right">
                                <p className="text-lg font-extrabold text-primary-600">
                                    QAR {selectedBooking.amount}
                                </p>
                                <Badge variant={paymentVariant[selectedBooking.paymentStatus]} size="sm">
                                    {selectedBooking.paymentStatus}
                                </Badge>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-2 pt-2">
                            <Button variant="primary" size="md" fullWidth>
                                Generate Invoice
                            </Button>
                            <Button variant="outline" size="md" fullWidth>
                                Update Status
                            </Button>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
}
