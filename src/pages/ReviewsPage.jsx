import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { testimonials } from "@/data";

export default function ReviewsPage() {
  return (
    <section className="bg-slate-900 py-14 md:py-24">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mb-12 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-amber-400">Reviews</p>
          <h1 className="mt-3 text-4xl font-black md:text-5xl">What guests say</h1>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((review) => (
            <Card key={review.name} className="rounded-[2rem] border-white/10 bg-white/5 text-white">
              <CardContent className="p-6">
                <div className="mb-4 flex items-center gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} fill="currentColor" />
                  ))}
                </div>
                <p className="leading-7 text-slate-200">"{review.text}"</p>
                <p className="mt-5 font-black">{review.name}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
