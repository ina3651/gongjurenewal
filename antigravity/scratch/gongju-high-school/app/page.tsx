"use client";

import { QUICK_LINKS } from "@/lib/constants";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import NoticeBoard from "@/components/NoticeBoard";
import Breadcrumb from "@/components/Breadcrumb";
import { Calendar, Utensils, FileText, CalendarCheck } from "lucide-react";

// Map icon strings to components
const iconMap: { [key: string]: any } = {
    FileText,
    CalendarCheck,
    Calendar,
    Utensils,
};

export default function Home() {
    return (
        <div className="min-h-screen bg-gray-50 font-sans">
            <Navbar />
            <Hero />

            <div className="container mx-auto px-4 mt-6">
                <Breadcrumb pageName="Main Dashboard" />
            </div>

            {/* Quick Access Links */}
            <section className="relative -mt-12 mb-16 px-4">
                <div className="container mx-auto">
                    {/* Updated grid and card styling as requested */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-white p-6 rounded-xl shadow-lg max-w-4xl mx-auto border border-gray-100">
                        {QUICK_LINKS.map((link) => {
                            const IconComponent = iconMap[link.icon as string];
                            return (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    className="flex flex-col items-center justify-center p-4 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors group"
                                >
                                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-3 group-hover:bg-blue-100 transition-colors">
                                        {IconComponent ? (
                                            <IconComponent className="w-6 h-6" />
                                        ) : (
                                            <span className="font-bold text-sm">?</span>
                                        )}
                                    </div>
                                    <span className="font-semibold text-gray-800 group-hover:text-blue-900 text-sm md:text-base">
                                        {link.label}
                                    </span>
                                </a>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Main Content Area: Notices & more */}
            <section className="pb-20">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
                        {/* Left: School News with Tabs */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                                학교소식
                                <span className="ml-2 text-sm font-normal text-gray-500">School News</span>
                            </h2>
                            <div className="h-96">
                                <NoticeBoard />
                            </div>
                        </div>

                        {/* Right: Placeholder for now / or other widgets like Gallery/Calendar */}
                        <div className="flex flex-col space-y-6">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                                    포토갤러리
                                    <span className="ml-2 text-sm font-normal text-gray-500">Gallery</span>
                                </h2>
                                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 h-96 flex items-center justify-center text-gray-400">
                                    <p>[Gallery Component Placeholder]</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


        </div>
    );
}
