import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { tours } from "@/data";

export default function ToursPage() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-14 md:py-24">
      <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-amber-400">Tour Packages</p>
          <h1 className="mt-3 text-4xl font-black md:text-5xl">Choose your experience</h1>
        </div>
        <p className="max-w-xl text-slate-300">
          These packages can be adjusted for families, cruise ship visitors, school groups, corporate teams, and special events.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {tours.map((tour, index) => {
          const Icon = tour.icon;
          return (
            <motion.div
              key={tour.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
            >
              <Card className="h-full overflow-hidden rounded-[2rem] border-white/10 bg-white/5 text-white shadow-xl shadow-black/20">
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={tour.image}
                    alt={tour.title}
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />
                  <div className="absolute left-4 top-4 rounded-2xl bg-slate-950/80 px-4 py-2 text-sm font-bold text-cyan-200 backdrop-blur">
                    {tour.duration}
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500 text-white">
                    <Icon size={24} />
                  </div>
                  <h2 className="text-2xl font-black">{tour.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{tour.description}</p>
                  <div className="mt-6 flex items-center justify-between">
                    <span className="font-bold text-amber-400">{tour.price}</span>
                    <Link
                      to={`/tours/${tour.slug}`}
                      className="text-sm font-bold text-white hover:text-cyan-300"
                    >
                      Details →
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
