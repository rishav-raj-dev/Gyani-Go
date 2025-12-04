"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { sessionStorage } from "@/lib/api-client";

const PUBLIC_PATHS = ["/login", "/signup"];

export function AuthGuard({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const pathname = usePathname();
    const [isAuthorized, setIsAuthorized] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const checkAuth = () => {
            // Check if current path is public
            if (PUBLIC_PATHS.includes(pathname)) {
                setIsAuthorized(true);
                setIsLoading(false);
                return;
            }

            // Check authentication
            const isAuthenticated = sessionStorage.isAuthenticated();

            if (!isAuthenticated) {
                setIsAuthorized(false);
                router.push("/login");
            } else {
                setIsAuthorized(true);
            }
            setIsLoading(false);
        };

        checkAuth();
    }, [pathname, router]);

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
            </div>
        );
    }

    // If not authorized and not loading, don't render children (redirecting)
    if (!isAuthorized && !PUBLIC_PATHS.includes(pathname)) {
        return null;
    }

    return <>{children}</>;
}
