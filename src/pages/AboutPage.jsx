import { Star } from "lucide-react";
import { features } from "@/data";

export default function AboutPage() {
    return (
        <section className="bg-white py-14 text-slate-950 md:py-24">
            <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:items-center">
                <div className="relative pb-20 lg:pb-0">
                    <img
                        src="https://images.unsplash.com/photo-1517760444937-f6397edcbbcd?auto=format&fit=crop&w=1200&q=80"
                        alt="Tour guide experience"
                        className="rounded-[2rem] shadow-2xl"
                    />
                    <div className="absolute -bottom-8 left-4 right-4 rounded-[1.5rem] bg-slate-950 p-5 text-white shadow-xl sm:left-6 sm:right-auto sm:max-w-xs sm:p-6">
                        <div className="flex items-center gap-1 text-amber-400">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} size={18} fill="currentColor" />
                            ))}
                        </div>
                        <p className="mt-3 font-bold">Trusted by local and international visitors.</p>
                    </div>
                </div>

                <div>
                    <p className="text-sm font-bold uppercase tracking-[0.3em] text-orange-600">About Us</p>
                    <h1 className="mt-3 text-4xl font-black md:text-5xl">
                        A tour team built around local knowledge and guest care.
                    </h1>
                    <p className="mt-6 text-lg leading-8 text-slate-700">
                        AE Island Tours helps visitors experience the best places, stories, food, beaches, and culture through
                        well-planned tours. Our team focuses on comfort, safety, clear pricing, and real local experiences.
                    </p>
                    <div className="mt-8 grid gap-4 sm:grid-cols-3">
                        {features.map((feature) => {
                            const Icon = feature.icon;
                            return (
                                <div key={feature.title} className="rounded-3xl bg-slate-100 p-5">
                                    <Icon className="text-orange-600" />
                                    <h2 className="mt-4 font-black">{feature.title}</h2>
                                    <p className="mt-2 text-sm leading-6 text-slate-600">{feature.text}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
