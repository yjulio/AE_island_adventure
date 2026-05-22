import { motion } from "framer-motion";
import { MapPin, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function HomePage() {
    return (
        <section className="relative min-h-[calc(100vh-72px)] overflow-hidden">
            <div className="absolute inset-0">
                <img
                    src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1800&q=80"
                    alt="Tropical island tour background"
                    className="h-full w-full object-cover opacity-55"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-950/70 to-slate-950" />
            </div>

            <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-20 lg:grid-cols-[1.1fr_0.9fr]">
                <motion.div initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-sm text-amber-100">
                        <MapPin size={16} /> Local island tours and custom travel experiences
                    </div>
                    <h1 className="max-w-4xl text-4xl font-black leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                        Discover unforgettable island adventures with trusted local guides.
                    </h1>
                    <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">
                        We create safe, friendly, and memorable tours for visitors, families, groups, and corporate travelers. Choose a package or request a custom trip.
                    </p>
                    <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                        <Link to="/tours" className="w-full sm:w-auto">
                            <Button className="w-full rounded-2xl bg-orange-500 px-7 py-3 text-base font-bold text-white hover:bg-orange-400 sm:w-auto">
                                View Tour Packages
                            </Button>
                        </Link>
                        <Link to="/contact" className="w-full sm:w-auto">
                            <Button variant="outline" className="w-full rounded-2xl border-white/30 bg-white/10 px-7 py-3 text-base font-bold text-white hover:bg-white/20 sm:w-auto">
                                Request Booking
                            </Button>
                        </Link>
                    </div>

                    <div className="mt-10 grid max-w-xl grid-cols-3 gap-4">
                        <div>
                            <p className="text-3xl font-black text-amber-400">50+</p>
                            <p className="text-sm text-slate-300">Tours completed</p>
                        </div>
                        <div>
                            <p className="text-3xl font-black text-amber-400">4.9</p>
                            <p className="text-sm text-slate-300">Guest rating</p>
                        </div>
                        <div>
                            <p className="text-3xl font-black text-amber-400">24/7</p>
                            <p className="text-sm text-slate-300">Support</p>
                        </div>
                    </div>
                </motion.div>

                <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.1 }}>
                    <Card className="rounded-[2rem] border-white/10 bg-white/10 text-white shadow-2xl shadow-black/30 backdrop-blur-xl">
                        <CardContent className="p-6 md:p-8">
                            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.3em] text-amber-300">Popular choice</p>
                            <h2 className="text-3xl font-black">Custom Island Day Tour</h2>
                            <p className="mt-4 text-slate-200">
                                Build a tour around your guest needs: airport pickup, beach stops, lunch, culture, photo locations, and return transfer.
                            </p>
                            <div className="mt-6 space-y-4">
                                {["Private or group tours", "Hotel and airport pickup", "Flexible half-day or full-day options"].map((item) => (
                                    <div key={item} className="flex items-center gap-3 rounded-2xl bg-white/10 p-3">
                                        <ShieldCheck className="text-amber-400" size={20} />
                                        <span className="text-sm text-slate-100">{item}</span>
                                    </div>
                                ))}
                            </div>
                            <Link to="/contact" className="mt-6 block">
                                <Button className="w-full rounded-2xl bg-orange-500 text-white hover:bg-orange-400">
                                    Plan My Tour
                                </Button>
                            </Link>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </section>
    );
}
