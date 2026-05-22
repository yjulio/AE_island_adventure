import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, CalendarDays, Users, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { tours } from "@/data";

export default function TourDetailPage() {
    const { slug } = useParams();
    const tour = tours.find((t) => t.slug === slug);

    if (!tour) return <Navigate to="/tours" replace />;

    const Icon = tour.icon;

    return (
        <div className="mx-auto max-w-7xl px-5 py-16">
            <Link
                to="/tours"
                className="mb-8 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-amber-400"
            >
                <ArrowLeft size={16} /> Back to Tours
            </Link>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <div className="relative mb-10 h-[220px] overflow-hidden rounded-[2rem] sm:h-[320px] md:h-[420px]">
                    <img src={tour.image} alt={tour.title} className="h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
                    <div className="absolute bottom-4 left-4 flex items-center gap-3 md:bottom-8 md:left-8 md:gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-orange-500 text-white md:h-14 md:w-14">
                            <Icon size={22} />
                        </div>
                        <div>
                            <p className="text-xs font-semibold text-amber-300 md:text-sm">{tour.duration}</p>
                            <h1 className="text-xl font-black sm:text-3xl md:text-4xl">{tour.title}</h1>
                        </div>
                    </div>
                </div>

                <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
                    <div>
                        <h2 className="text-2xl font-black">About this tour</h2>
                        <p className="mt-4 text-lg leading-8 text-slate-300">{tour.description}</p>
                        <div className="mt-8 grid gap-4 sm:grid-cols-3">
                            {[
                                { icon: CalendarDays, label: "Duration", value: tour.duration },
                                { icon: Users, label: "Group Size", value: "Up to 12 guests" },
                                { icon: ShieldCheck, label: "Includes", value: "Guide & Transport" },
                            ].map(({ icon: ItemIcon, label, value }) => (
                                <div key={label} className="rounded-3xl bg-white/5 p-5">
                                    <ItemIcon className="text-cyan-300" size={22} />
                                    <p className="mt-3 text-sm text-slate-400">{label}</p>
                                    <p className="mt-1 font-bold">{value}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-xl">
                        <p className="text-3xl font-black text-amber-400">{tour.price}</p>
                        <p className="mt-1 text-sm text-slate-400">per person</p>
                        <Link to="/contact" state={{ tour: tour.title }} className="mt-6 block">
                            <Button className="w-full rounded-2xl bg-orange-500 text-base font-bold text-white hover:bg-orange-400">
                                Book This Tour
                            </Button>
                        </Link>
                        <Link to="/contact" className="mt-3 block">
                            <Button
                                variant="outline"
                                className="w-full rounded-2xl border-white/20 bg-transparent text-white hover:bg-white/10"
                            >
                                Ask a Question
                            </Button>
                        </Link>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
