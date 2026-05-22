import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

export default function LandingPage() {
    const navigate = useNavigate();
    const [ready, setReady] = useState(false);

    useEffect(() => {
        const t = setTimeout(() => setReady(true), 100);
        return () => clearTimeout(t);
    }, []);

    return (
        <div className="relative flex h-screen w-screen items-center justify-center overflow-hidden bg-black">
            {/* Logo as full-screen background */}
            <img
                src="/logo.jpeg"
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
                style={{ filter: "blur(2px) brightness(0.38) saturate(1.4)", transform: "scale(1.06)" }}
            />

            {/* Radial vignette overlay */}
            <div
                className="absolute inset-0"
                style={{ background: "radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.82) 100%)" }}
            />

            {/* Centered logo + content */}
            <div className="relative z-10 flex flex-col items-center gap-8 px-6 text-center">
                {/* Logo medallion */}
                <motion.div
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                    className="logo-zoom rounded-3xl border-4 border-amber-400/60 shadow-[0_0_60px_rgba(251,146,60,0.5)]"
                    style={{ padding: 6 }}
                >
                    <img
                        src="/logo.jpeg"
                        alt="AE Island Adventures"
                        className="h-48 w-48 rounded-2xl object-cover sm:h-56 sm:w-56"
                    />
                </motion.div>

                {/* Company name */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.7 }}
                >
                    <h1 className="text-4xl font-black tracking-tight text-white drop-shadow-lg sm:text-5xl md:text-6xl">
                        AE Island{" "}
                        <span className="text-amber-400">Adventures</span>
                    </h1>
                    <p className="mt-3 text-lg font-medium tracking-[0.25em] text-amber-300/90 uppercase">
                        Discover the Real Vanuatu
                    </p>
                </motion.div>

                {/* Divider */}
                <motion.div
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={{ scaleX: 1, opacity: 1 }}
                    transition={{ delay: 0.9, duration: 0.6 }}
                    className="h-px w-48 bg-gradient-to-r from-transparent via-amber-400 to-transparent"
                />

                {/* CTA */}
                <motion.button
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.1, duration: 0.6 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => navigate("/home")}
                    className="flex items-center gap-2 rounded-2xl bg-orange-500 px-8 py-4 text-lg font-bold text-white shadow-[0_0_30px_rgba(249,115,22,0.5)] hover:bg-orange-400 transition-colors"
                >
                    Explore Our Tours <ChevronRight size={20} />
                </motion.button>

                {/* Tagline */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 0.8 }}
                    className="text-sm text-slate-400"
                >
                    Local guides · Custom tours · Unforgettable experiences
                </motion.p>
            </div>
        </div>
    );
}
