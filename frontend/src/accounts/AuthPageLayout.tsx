import type { ReactNode } from "react";

export default function AuthPageLayout({ children }: { children: ReactNode }) {
    return (
        <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
            <div className="flex items-center justify-center p-6 md:p-12 ring-1">
                <div className="w-full max-w-md">
                    <div className="px-6 pt-6 pb-8">
                        <img className="w-64 h-auto" alt="Ordex" src="/images/Logo.png" />
                    </div>
                    {children}
                </div>
            </div>
            <div className="relative hidden min-w-0 lg:block">
                <img className="absolute inset-0 h-full w-full object-cover" alt="" src="/images/login/image.png" />
            </div>
        </div>
    );
}
