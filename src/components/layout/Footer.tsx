import Link from "next/link";
import { Compass, ShieldCheck, MapPin, Mail, Phone } from "lucide-react";
import { NEFTALI_CAL_COM_URL, NEFTALI_SESSION } from "@/lib/neftali";

export function Footer() {
    return (
        <footer className="bg-[#090A0F] text-[#E2E8F0] border-t border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
                    {/* Brand */}
                    <div className="md:col-span-1 space-y-4">
                        <Link href="/" className="flex items-center gap-2.5">
                            <div className="w-9 h-9 rounded-xl bg-[#111622] border border-[#38BDF8]/40 flex items-center justify-center">
                                <Compass size={20} className="text-[#38BDF8]" />
                            </div>
                            <div className="leading-tight">
                                <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#38BDF8]">PRAXOS · MENTORALIS</span>
                                <span className="font-bold text-base text-[#F8FAFC]">Conética Educativa</span>
                            </div>
                        </Link>
                        <p className="text-sm text-[#94A3B8] leading-relaxed">
                            Pensamiento aplicado a la vida real: estudio, vocación y decisiones.
                        </p>
                        <div className="inline-flex items-center gap-2 text-xs text-[#7DD3FC] bg-[#111622] border border-[#38BDF8]/30 px-3 py-1.5 rounded-lg">
                            <ShieldCheck size={14} />
                            <span>Servicio educativo (no clínico)</span>
                        </div>
                    </div>

                    {/* Plataforma */}
                    <div>
                        <h3 className="text-sm font-bold text-[var(--color-brand-900)] uppercase tracking-wider mb-4">
                            Plataforma
                        </h3>
                        <ul className="space-y-2.5 text-sm">
                            <li><Link href="/services" className="hover:text-[var(--color-brand-700)] transition-colors">Servicios y Mentoría</Link></li>
                            <li><Link href="/pricing" className="hover:text-[var(--color-brand-700)] transition-colors">Planes y Precios</Link></li>
                            <li><Link href="/schools" className="hover:text-[var(--color-brand-700)] transition-colors">Talleres para Escuelas</Link></li>
                            <li><Link href="/blog" className="hover:text-[var(--color-brand-700)] transition-colors">Blog</Link></li>
                        </ul>
                    </div>

                    {/* Legal y Ética */}
                    <div>
                        <h3 className="text-sm font-bold text-[var(--color-brand-900)] uppercase tracking-wider mb-4">
                            Ética y Legal
                        </h3>
                        <ul className="space-y-2.5 text-sm">
                            <li><Link href="/legal/ethics" className="hover:text-[var(--color-brand-700)] transition-colors">Declaración Ética</Link></li>
                            <li><Link href="/legal/privacy" className="hover:text-[var(--color-brand-700)] transition-colors">Aviso de Privacidad (LFPDPPP)</Link></li>
                            <li><Link href="/legal/terms" className="hover:text-[var(--color-brand-700)] transition-colors">Términos de Uso</Link></li>
                            <li><Link href="/auth/login" className="hover:text-[var(--color-brand-700)] transition-colors">Acceso a Usuarios</Link></li>
                        </ul>
                    </div>

                    {/* Contacto */}
                    <div>
                        <h3 className="text-sm font-bold text-[var(--color-brand-900)] uppercase tracking-wider mb-4">
                            Contacto
                        </h3>
                        <ul className="space-y-3 text-sm text-[var(--color-text-muted)]">
                            <li className="flex items-center gap-2">
                                <MapPin size={16} className="text-[var(--color-accent-600)] flex-shrink-0" />
                                <span>Aguascalientes, Ags., México</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <Phone size={16} className="text-[var(--color-accent-600)] flex-shrink-0" />
                                <a
                                    href="https://wa.me/5214494959259"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-[var(--color-brand-700)] transition-colors"
                                >
                                    WhatsApp: 449 495 9259
                                </a>
                            </li>
                            <li className="flex items-center gap-2">
                                <Mail size={16} className="text-[var(--color-accent-600)] flex-shrink-0" />
                                <a
                                    href="mailto:contacto@coneticaeducativa.com"
                                    className="hover:text-[var(--color-brand-700)] transition-colors"
                                >
                                    contacto@coneticaeducativa.com
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Consultoría filosófica NEFTALÍ */}
                <div className="mt-12 pt-8 border-t border-white/10 text-center">
                    <p className="text-sm font-bold text-[#F8FAFC]">
                        Consultoría filosófica NEFTALÍ · {NEFTALI_SESSION.name}
                    </p>
                    <p className="text-sm text-[#94A3B8] mt-1">
                        {NEFTALI_SESSION.duration}, {NEFTALI_SESSION.priceLabel} {NEFTALI_SESSION.priceNote.toLowerCase()}. {NEFTALI_SESSION.cancellation}. {NEFTALI_SESSION.notTherapy}. {NEFTALI_SESSION.credentials}.{" "}
                        <a href={NEFTALI_CAL_COM_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#7DD3FC] underline underline-offset-2">
                            Agendar sesión
                        </a>
                    </p>
                </div>

                <div className="mt-8 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[#94A3B8]">
                    <p>© {new Date().getFullYear()} PRAXOS · MENTORALIS — Conética Educativa. Todos los derechos reservados.</p>
                    <div className="flex flex-wrap items-center gap-4">
                        <a href="https://praxos.com.mx" target="_blank" rel="noopener noreferrer" className="text-[#7DD3FC] hover:underline">praxos.com.mx</a>
                        <a href="https://lab.praxos.com.mx" target="_blank" rel="noopener noreferrer" className="text-[#7DD3FC] hover:underline">lab.praxos.com.mx</a>
                        <span>Guías CENEVAL EXANI-II y SEP.</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
