import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function NotFoundPage() {
    return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 px-5 text-center">
            <p className="text-7xl font-black text-cyan-300">404</p>
            <h1 className="text-3xl font-black">Page not found</h1>
            <p className="text-slate-400">The page you're looking for doesn't exist.</p>
            <Link to="/">
                <Button className="rounded-2xl bg-cyan-400 px-7 py-3 text-slate-950 hover:bg-cyan-300">Go Home</Button>
            </Link>
        </div>
    );
}
