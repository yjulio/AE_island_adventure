import { MapPin, Waves, Mountain, Users, CalendarDays, ShieldCheck } from "lucide-react";

export const tours = [
    {
        slug: "island-discovery",
        title: "Island Discovery Tour",
        price: "From VT 7,500",
        duration: "Full Day",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
        description: "Explore beaches, cultural villages, local markets, blue holes, and scenic viewpoints with a friendly local guide.",
        icon: MapPin,
    },
    {
        slug: "snorkeling-blue-water",
        title: "Snorkeling & Blue Water Escape",
        price: "From VT 6,000",
        duration: "Half Day",
        image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80",
        description: "Swim in crystal-clear water, enjoy reef views, and relax with a safe guided ocean experience.",
        icon: Waves,
    },
    {
        slug: "volcano-adventure",
        title: "Volcano & Adventure Experience",
        price: "From VT 12,000",
        duration: "Full Day",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
        description: "A thrilling guided adventure for visitors who want nature, culture, local stories, and unforgettable photos.",
        icon: Mountain,
    },
];

export const features = [
    { title: "Local Guides", text: "Tours led by experienced guides who know the land, culture, and hidden spots.", icon: Users },
    { title: "Easy Booking", text: "Simple booking form, fast confirmation, and flexible tour planning.", icon: CalendarDays },
    { title: "Safe & Reliable", text: "Guest safety, clear communication, and reliable transport are part of every tour.", icon: ShieldCheck },
];

export const testimonials = [
    { name: "Sarah M.", text: "The island tour was beautiful, well organized, and our guide made the whole day special." },
    { name: "James R.", text: "Great service, friendly team, and the snorkeling spot was amazing. Highly recommended." },
    { name: "Lina T.", text: "A real local experience. The booking was easy and the tour felt personal, not rushed." },
];
