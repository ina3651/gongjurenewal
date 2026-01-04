import { HERO_CONTENT } from "@/lib/constants";

export default function Hero() {
    return (
        <section className="bg-gradient-to-r from-blue-900 to-indigo-800 text-white py-20 md:py-32">
            <div className="container mx-auto px-4 text-center">
                <h1 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">
                    {HERO_CONTENT.title}
                </h1>
                <p className="text-lg md:text-2xl text-blue-100 opacity-90">
                    {HERO_CONTENT.subtitle}
                </p>
            </div>
        </section>
    );
}
