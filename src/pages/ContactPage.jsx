import { useLocation } from "react-router-dom";
import { MapPin, Phone, Mail, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { tours } from "@/data";

export default function ContactPage() {
    const location = useLocation();
    const preselectedTour = location.state?.tour ?? "";

    return (
        <section className="mx-auto max-w-7xl px-5 py-14 md:py-24">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
                <div>
                    <p className="text-sm font-bold uppercase tracking-[0.3em] text-amber-400">Contact</p>
                    <h1 className="mt-3 text-4xl font-black md:text-5xl">Ready to book a tour?</h1>
                    <p className="mt-6 text-lg leading-8 text-slate-300">
                        Send us your preferred date, number of guests, hotel location, and the type of experience you want. We
                        will confirm availability and pricing.
                    </p>

                    <div className="mt-8 space-y-4">
                        <a
                            href="tel:+6787730398"
                            className="flex items-center gap-4 rounded-3xl bg-white/5 p-4 hover:bg-white/10"
                        >
                            <Phone className="text-amber-400" />
                            <span>+678 7730398</span>
                        </a>
                        <a
                            href="mailto:bookings@example.com"
                            className="flex items-center gap-4 rounded-3xl bg-white/5 p-4 hover:bg-white/10"
                        >
                            <Mail className="text-amber-400" />
                            <span>bookings@example.com</span>
                        </a>
                        <div className="flex items-center gap-4 rounded-3xl bg-white/5 p-4">
                            <MapPin className="text-amber-400" />
                            <div>
                                <p>Nambatu Area</p>
                                <p className="text-slate-400">Port Vila, Vanuatu</p>
                            </div>
                        </div>
                    </div>
                </div>

                <Card className="rounded-[2rem] border-white/10 bg-white text-slate-950 shadow-2xl">
                    <CardContent className="p-6 md:p-8">
                        <form className="grid gap-5" onSubmit={(e) => e.preventDefault()}>
                            <div className="grid gap-5 md:grid-cols-2">
                                <label className="grid gap-2 text-sm font-bold">
                                    Full Name
                                    <input
                                        className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-orange-500"
                                        placeholder="Your name"
                                    />
                                </label>
                                <label className="grid gap-2 text-sm font-bold">
                                    Email or WhatsApp
                                    <input
                                        className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-orange-500"
                                        placeholder="Contact details"
                                    />
                                </label>
                            </div>
                            <div className="grid gap-5 md:grid-cols-2">
                                <label className="grid gap-2 text-sm font-bold">
                                    Preferred Date
                                    <input
                                        type="date"
                                        className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-orange-500"
                                    />
                                </label>
                                <label className="grid gap-2 text-sm font-bold">
                                    Number of Guests
                                    <input
                                        type="number"
                                        min="1"
                                        className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-orange-500"
                                        placeholder="2"
                                    />
                                </label>
                            </div>
                            <label className="grid gap-2 text-sm font-bold">
                                Tour Interest
                                <select
                                    defaultValue={preselectedTour}
                                    className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-orange-500"
                                >
                                    <option value="">Select a tour…</option>
                                    {tours.map((t) => (
                                        <option key={t.slug} value={t.title}>
                                            {t.title}
                                        </option>
                                    ))}
                                    <option value="Custom Tour">Custom Tour</option>
                                </select>
                            </label>
                            <label className="grid gap-2 text-sm font-bold">
                                Message
                                <textarea
                                    rows="5"
                                    className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-orange-500"
                                    placeholder="Tell us pickup location, time, and special requests"
                                />
                            </label>
                            <Button className="rounded-2xl bg-slate-950 py-3 text-base font-bold text-white hover:bg-slate-800">
                                <Send className="mr-2" size={18} /> Send Booking Request
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </section>
    );
}
