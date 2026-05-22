import { useState } from "react";
import { NavLink, Link, Outlet } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
    { label: "Tours", path: "/tours" },
    { label: "About", path: "/about" },
    { label: "Gallery", path: "/gallery" },
    { label: "Reviews", path: "/reviews" },
    { label: "Contact", path: "/contact" },
];

export default function Layout() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <div className="min-h-screen bg-slate-950 text-white">
            <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-slate-950/90 backdrop-blur-xl">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
                    <Link to="/home" className="flex items-center gap-3">
                        <img
                            src="/logo.jpeg"
                            alt="AE Island Adventures"
                            className="logo-zoom h-36 w-36 rounded-xl object-cover"
                        />
                        <div>
                            <p className="text-lg font-bold leading-tight">AE Island Adventures</p>
                            <p className="text-xs text-amber-300">Discover the Real Vanuatu</p>
                        </div>
                    </Link>

                    <nav className="hidden items-center gap-7 md:flex">
                        {navItems.map(({ label, path }) => (
                            <NavLink
                                key={path}
                                to={path}
                                className={({ isActive }) =>
                                    `text-sm transition hover:text-amber-400 ${isActive ? "font-semibold text-amber-400" : "text-slate-200"}`
                                }
                            >
                                {label}
                            </NavLink>
                        ))}
                    </nav>

                    <Link to="/contact" className="hidden md:block">
                        <Button className="rounded-2xl bg-orange-500 px-5 text-white hover:bg-orange-400">
                            Book Now
                        </Button>
                    </Link>

                    <button
                        className="md:hidden"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle menu"
                    >
                        {menuOpen ? <X /> : <Menu />}
                    </button>
                </div>

                {menuOpen && (
                    <div className="border-t border-white/10 bg-slate-950 px-5 py-4 md:hidden">
                        <div className="flex flex-col gap-4">
                            {navItems.map(({ label, path }) => (
                                <NavLink
                                    key={path}
                                    to={path}
                                    onClick={() => setMenuOpen(false)}
                                    className={({ isActive }) =>
                                        `text-sm transition ${isActive ? "font-semibold text-amber-400" : "text-slate-200"}`
                                    }
                                >
                                    {label}
                                </NavLink>
                            ))}
                            <Link to="/contact" onClick={() => setMenuOpen(false)}>
                                <Button className="w-full rounded-2xl bg-orange-500 text-white hover:bg-orange-400">
                                    Book Now
                                </Button>
                            </Link>
                        </div>
                    </div>
                )}

            </header>

            <main className="pt-[156px]">
                <Outlet />
            </main>

            <footer className="border-t border-white/10 bg-slate-950 px-5 py-8">
                <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm text-slate-400 md:flex-row md:items-center">
                    <div>
                        <p>© 2026 AE Island Adventures. All rights reserved.</p>
                        <p className="mt-1">Nambatu Area, Port Vila, Vanuatu &nbsp;·&nbsp; +678 7730398</p>
                    </div>
                    <div className="flex gap-5">
                        <Link to="/tours" className="hover:text-amber-400">Tours</Link>
                        <Link to="/about" className="hover:text-amber-400">About</Link>
                        <Link to="/contact" className="hover:text-amber-400">Contact</Link>
                    </div>
                </div>
            </footer>
        </div>
    );
}
