"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Compass, ArrowRight, LayoutDashboard } from "lucide-react";
import { getCurrentUser, fetchServerSession, getRedirectPath, type User } from "@/lib/auth-service";
import { Button } from "@/components/ui/Button";
import { clsx } from "clsx";

const NAV_LINKS = [
    { href: "/services", label: "Servicios" },
    { href: "/pricing", label: "Planes" },
    { href: "/schools", label: "Escuelas" },
    { href: "/blog", label: "Blog" },
    { href: "/legal/ethics", label: "Ética" },
];

export function Navbar() {
    const pathname = usePathname();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        setUser(getCurrentUser());
        fetchServerSession().then((u) => {
            setUser(u);
        });
    }, [pathname]);

    return (
        <header className="sticky top-0 z-40 glass-effect">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Brand */}
                    <Link href="/" className="flex items-center gap-2.5 group">
                        <div className="w-9 h-9 rounded-xl gradient-brand text-[#090A0F] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                            <Compass size={20} className="text-[#090A0F]" />
                        </div>
                        <div className="leading-tight">
                            <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#38BDF8]">
                                PRAXOS · EDUCACIÓN
                            </span>
                            <span className="font-bold text-base text-[#F8FAFC] tracking-tight">
                                Conética Educativa
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Links */}
                    <nav className="hidden xl:flex items-center gap-1">
                        {NAV_LINKS.map((link) => {
                            const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={clsx(
                                        "px-3.5 py-2 rounded-lg text-sm font-medium transition-colors",
                                        active
                                            ? "bg-[#38BDF8]/15 text-[#7DD3FC] border border-[#38BDF8]/35"
                                            : "text-slate-300 hover:text-white hover:bg-white/5"
                                    )}
                                >
                                    {link.label}
                                </Link>
                            );
                        })}
                        <a
                            href="https://praxos.com.mx"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ml-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-[#7DD3FC] hover:bg-white/5 transition-colors"
                        >
                            ← praxos.com.mx
                        </a>
                        <a
                            href="https://exani.praxos.com.mx/?tab=tools"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-[#7DD3FC] hover:bg-white/5 transition-colors"
                        >
                            EXANI-II
                        </a>
                    </nav>

                    {/* Actions */}
                    <div className="hidden xl:flex items-center gap-3">
                        <a
                            href="https://cal.com/miguel-neftali-lopez-wnkrwr/consultoria"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3.5 py-2 text-sm font-semibold text-[var(--color-accent-600)] hover:text-[var(--color-brand-700)] transition-colors"
                        >
                            Sesión Praxos · $400
                        </a>
                        {user ? (
                            <Link href={getRedirectPath(user.role)}>
                                <Button size="sm" className="gap-2">
                                    <LayoutDashboard size={16} />
                                    Ir a mi Panel
                                </Button>
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href="/auth/login"
                                    className="px-3.5 py-2 text-sm font-medium text-slate-300 hover:text-[#7DD3FC] transition-colors"
                                >
                                    Iniciar Sesión
                                </Link>
                                <Link href="/auth/register">
                                    <Button size="sm" className="gap-1.5">
                                        Crear cuenta
                                        <ArrowRight size={15} />
                                    </Button>
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile toggle */}
                    <button
                        type="button"
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="xl:hidden p-2 rounded-lg text-slate-200 hover:bg-white/10"
                        aria-label="Abrir menú de navegación"
                    >
                        {mobileOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </div>

            {/* Mobile drawer */}
            {mobileOpen && (
                <div className="xl:hidden bg-[#111622] border-t border-white/10 px-4 py-4 space-y-2 shadow-lg">
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setMobileOpen(false)}
                            className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-200 hover:bg-white/5"
                        >
                            {link.label}
                        </Link>
                    ))}
                    <div className="flex gap-2 px-3 py-1">
                        <a
                            href="https://praxos.com.mx"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs font-medium text-[#7DD3FC] hover:underline"
                        >
                            ← praxos.com.mx
                        </a>
                        <span className="text-slate-600">·</span>
                        <a
                            href="https://exani.praxos.com.mx/?tab=tools"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs font-medium text-[#7DD3FC] hover:underline"
                        >
                            EXANI-II
                        </a>
                    </div>
                    <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
                        <a
                            href="https://cal.com/miguel-neftali-lopez-wnkrwr/consultoria"
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setMobileOpen(false)}
                            className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-[var(--color-accent-600)] hover:bg-slate-50"
                        >
                            Sesión Praxos · $400
                        </a>
                        {user ? (
                            <Link href={getRedirectPath(user.role)} onClick={() => setMobileOpen(false)}>
                                <Button className="w-full justify-center gap-2">
                                    <LayoutDashboard size={16} /> Ir a mi Panel
                                </Button>
                            </Link>
                        ) : (
                            <>
                                <Link href="/auth/login" onClick={() => setMobileOpen(false)}>
                                    <Button variant="outline" className="w-full justify-center">
                                        Iniciar Sesión
                                    </Button>
                                </Link>
                                <Link href="/auth/register" onClick={() => setMobileOpen(false)}>
                                    <Button className="w-full justify-center">
                                        Crear cuenta
                                    </Button>
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            )}
        </header>
    );
}
