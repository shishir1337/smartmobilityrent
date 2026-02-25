"use client";

import {
    ArrowUpRight,
    ArrowDownRight,
    Package,
    ShoppingCart,
    DollarSign,
    Clock,
    AlertTriangle,
    TrendingUp,
    Users,
    ChevronRight,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

/* ========================================
   Stats Data
   ======================================== */

const stats = [
    {
        label: "Active Rentals",
        value: "47",
        change: "+12%",
        positive: true,
        icon: Package,
        color: "bg-primary-50 text-primary-600",
    },
    {
        label: "Pending Bookings",
        value: "8",
        change: "+3",
        positive: false,
        icon: Clock,
        color: "bg-amber-50 text-amber-600",
    },
    {
        label: "Revenue (MTD)",
        value: "QAR 24,580",
        change: "+18%",
        positive: true,
        icon: DollarSign,
        color: "bg-emerald-50 text-emerald-600",
    },
    {
        label: "Overdue",
        value: "3",
        change: "-2",
        positive: true,
        icon: AlertTriangle,
        color: "bg-red-50 text-red-600",
    },
];

const recentBookings = [
    {
        id: "BK-0047",
        customer: "Ahmed Al-Mansoori",
        product: "Premium Wheelchair",
        status: "active",
        amount: "QAR 140",
        time: "2h ago",
    },
    {
        id: "BK-0046",
        customer: "Sarah Johnson",
        product: "Baby Stroller Combo",
        status: "pending",
        amount: "QAR 70",
        time: "4h ago",
    },
    {
        id: "BK-0045",
        customer: "Mohammed K.",
        product: "Hospital Bed",
        status: "out_for_delivery",
        amount: "QAR 240",
        time: "5h ago",
    },
    {
        id: "BK-0044",
        customer: "Lisa Wang",
        product: "Electric Wheelchair",
        status: "overdue",
        amount: "QAR 200",
        time: "1d ago",
    },
    {
        id: "BK-0043",
        customer: "Ali Hassan",
        product: "Projector 4K",
        status: "returned",
        amount: "QAR 105",
        time: "2d ago",
    },
];

const statusConfig: Record<string, { label: string; variant: "success" | "warning" | "danger" | "info" | "default" }> = {
    active: { label: "Active", variant: "success" },
    pending: { label: "Pending", variant: "warning" },
    out_for_delivery: { label: "Delivering", variant: "info" },
    overdue: { label: "Overdue", variant: "danger" },
    returned: { label: "Returned", variant: "default" },
};

/* ========================================
   Revenue Chart Placeholder
   ======================================== */

function RevenueChart() {
    const bars = [65, 45, 80, 55, 70, 90, 75, 60, 85, 95, 70, 88];
    const months = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];

    return (
        <div className="bg-white rounded-2xl border border-surface-100 p-4">
            <div className="flex items-center justify-between mb-4">
                <div>
                    <h3 className="text-sm font-bold text-surface-800">Revenue Overview</h3>
                    <p className="text-xs text-surface-400 mt-0.5">Monthly revenue (2024)</p>
                </div>
                <Badge variant="primary" size="sm">
                    <TrendingUp className="w-3 h-3" /> +18%
                </Badge>
            </div>

            {/* Simple bar chart */}
            <div className="flex items-end gap-1.5 h-32">
                {bars.map((h, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1">
                        <div
                            className={`w-full rounded-t-md transition-all duration-300 ${i === bars.length - 2
                                    ? "bg-primary-500"
                                    : i === bars.length - 1
                                        ? "bg-primary-300"
                                        : "bg-surface-200"
                                }`}
                            style={{ height: `${h}%` }}
                        />
                        <span className="text-[9px] text-surface-400">{months[i]}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

/* ========================================
   Admin Dashboard
   ======================================== */

export default function AdminDashboard() {
    return (
        <div className="p-4 lg:p-6 space-y-5 max-w-7xl">
            {/* ==========================================
          Welcome Header
          ========================================== */}
            <div>
                <h1 className="text-xl font-bold text-surface-900">Dashboard</h1>
                <p className="text-sm text-surface-500 mt-0.5">
                    Welcome back, Admin • {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
                </p>
            </div>

            {/* ==========================================
          Stats Grid
          ========================================== */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {stats.map(({ label, value, change, positive, icon: Icon, color }) => (
                    <div
                        key={label}
                        className="bg-white rounded-2xl border border-surface-100 p-4 shadow-xs"
                    >
                        <div className="flex items-center justify-between mb-3">
                            <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center`}>
                                <Icon className="w-5 h-5" />
                            </div>
                            <div
                                className={`flex items-center gap-0.5 text-xs font-semibold ${positive ? "text-emerald-600" : "text-red-500"
                                    }`}
                            >
                                {positive ? (
                                    <ArrowUpRight className="w-3 h-3" />
                                ) : (
                                    <ArrowDownRight className="w-3 h-3" />
                                )}
                                {change}
                            </div>
                        </div>
                        <p className="text-lg font-extrabold text-surface-900">{value}</p>
                        <p className="text-xs text-surface-400 mt-0.5">{label}</p>
                    </div>
                ))}
            </div>

            {/* ==========================================
          Revenue Chart
          ========================================== */}
            <RevenueChart />

            {/* ==========================================
          Recent Bookings
          ========================================== */}
            <div className="bg-white rounded-2xl border border-surface-100">
                <div className="flex items-center justify-between px-4 py-3.5 border-b border-surface-100">
                    <h3 className="text-sm font-bold text-surface-800">
                        Recent Bookings
                    </h3>
                    <button className="flex items-center gap-1 text-xs font-semibold text-primary-600 min-h-0">
                        View All
                        <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                </div>

                <div className="divide-y divide-surface-100">
                    {recentBookings.map((booking) => {
                        const config = statusConfig[booking.status];
                        return (
                            <div
                                key={booking.id}
                                className="flex items-center gap-3 px-4 py-3 hover:bg-surface-50 transition-colors"
                            >
                                {/* Avatar */}
                                <div className="w-9 h-9 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 text-xs font-bold shrink-0">
                                    {booking.customer.charAt(0)}
                                </div>

                                {/* Info */}
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-semibold text-surface-900 truncate">
                                        {booking.customer}
                                    </p>
                                    <p className="text-xs text-surface-400 truncate">
                                        {booking.product} • {booking.id}
                                    </p>
                                </div>

                                {/* Status + Amount */}
                                <div className="text-right shrink-0">
                                    <Badge variant={config.variant} size="sm">
                                        {config.label}
                                    </Badge>
                                    <p className="text-xs font-semibold text-surface-700 mt-1">
                                        {booking.amount}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* ==========================================
          Quick Actions
          ========================================== */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                    { label: "Add Product", icon: Package, color: "bg-primary-50 text-primary-600" },
                    { label: "New Booking", icon: ShoppingCart, color: "bg-amber-50 text-amber-600" },
                    { label: "View Customers", icon: Users, color: "bg-violet-50 text-violet-600" },
                    { label: "Generate Report", icon: TrendingUp, color: "bg-emerald-50 text-emerald-600" },
                ].map(({ label, icon: Icon, color }) => (
                    <button
                        key={label}
                        className="flex flex-col items-center gap-2 p-4 bg-white rounded-2xl border border-surface-100 hover:shadow-md transition-all duration-150 min-h-0"
                    >
                        <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center`}>
                            <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-semibold text-surface-700">{label}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}
