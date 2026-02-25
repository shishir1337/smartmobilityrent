export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen flex flex-col bg-white">
            {/* Remove the default header/nav for auth pages */}
            <style>{`
        header, nav.fixed { display: none !important; }
        main { padding-top: 0 !important; padding-bottom: 0 !important; }
      `}</style>
            {children}
        </div>
    );
}
