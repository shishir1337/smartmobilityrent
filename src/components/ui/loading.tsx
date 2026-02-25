function Spinner({ className = "w-5 h-5" }: { className?: string }) {
    return (
        <svg
            className={`animate-spin text-primary-600 ${className}`}
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
        >
            <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
            />
            <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
        </svg>
    );
}

function SkeletonCard({ className = "" }: { className?: string }) {
    return (
        <div className={`bg-white rounded-2xl overflow-hidden shadow-xs border border-surface-100 ${className}`}>
            <div className="aspect-video shimmer" />
            <div className="p-4 space-y-3">
                <div className="h-4 w-3/4 rounded-lg shimmer" />
                <div className="h-3 w-1/2 rounded-lg shimmer" />
                <div className="flex justify-between items-center pt-1">
                    <div className="h-5 w-20 rounded-lg shimmer" />
                    <div className="h-8 w-16 rounded-lg shimmer" />
                </div>
            </div>
        </div>
    );
}

function SkeletonLine({ width = "w-full", height = "h-4" }: { width?: string; height?: string }) {
    return <div className={`${width} ${height} rounded-lg shimmer`} />;
}

function PageLoader() {
    return (
        <div className="flex items-center justify-center min-h-[60vh]">
            <div className="text-center space-y-3">
                <Spinner className="w-8 h-8 mx-auto" />
                <p className="text-sm text-surface-500">Loading...</p>
            </div>
        </div>
    );
}

function EmptyState({
    icon,
    title,
    description,
    action,
}: {
    icon?: React.ReactNode;
    title: string;
    description?: string;
    action?: React.ReactNode;
}) {
    return (
        <div className="flex flex-col items-center justify-center py-12 px-6 text-center">
            {icon && (
                <div className="w-16 h-16 rounded-2xl bg-surface-100 flex items-center justify-center text-surface-400 mb-4">
                    {icon}
                </div>
            )}
            <h3 className="text-base font-semibold text-surface-800">{title}</h3>
            {description && (
                <p className="text-sm text-surface-500 mt-1 max-w-xs">{description}</p>
            )}
            {action && <div className="mt-4">{action}</div>}
        </div>
    );
}

export { Spinner, SkeletonCard, SkeletonLine, PageLoader, EmptyState };
