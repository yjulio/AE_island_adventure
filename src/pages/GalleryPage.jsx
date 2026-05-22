import { motion } from "framer-motion";

const images = [
    { src: "https://images.unsplash.com/photo-1470770903676-69b98201ea1c?auto=format&fit=crop&w=900&q=80", alt: "Beach sunset" },
    { src: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=80", alt: "Tropical waters" },
    { src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80", alt: "Island shoreline" },
    { src: "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=900&q=80", alt: "Local culture" },
];

export default function GalleryPage() {
    return (
        <section className="mx-auto max-w-7xl px-5 py-14 md:py-24">
            <div className="mb-12 text-center">
                <p className="text-sm font-bold uppercase tracking-[0.3em] text-amber-400">Gallery</p>
                <h1 className="mt-3 text-4xl font-black md:text-5xl">Moments your guests will remember</h1>
            </div>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {images.map(({ src, alt }, index) => (
                    <motion.img
                        key={src}
                        src={src}
                        alt={alt}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.08 }}
                        className="h-48 w-full rounded-[2rem] object-cover shadow-xl shadow-black/30 sm:h-64 md:h-72"
                    />
                ))}
            </div>
        </section>
    );
}
