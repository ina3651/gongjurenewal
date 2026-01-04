"use client";

import { useState } from "react";
import { NAV_ITEMS } from "@/lib/constants";
import { Menu, X, Search } from "lucide-react";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="bg-white shadow-sm sticky top-0 z-50">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-blue-900 rounded-full flex items-center justify-center text-white font-bold text-xs">G</div>
                    <span className="text-xl font-bold text-blue-900">공주고등학교</span>
                </div>

                {/* Desktop Nav */}
                <nav className="hidden md:flex space-x-8">
                    {NAV_ITEMS.map((item) => (
                        <a
                            key={item.label}
                            href={item.href}
                            className="text-gray-700 hover:text-blue-900 font-medium transition-colors"
                            title={item.subItems ? `${item.subItems.length} sub-items` : ""}
                        >
                            {item.label}
                        </a>
                    ))}
                </nav>

                {/* Search Bar (Desktop) */}
                <div className="hidden md:flex items-center space-x-2 bg-gray-100 px-3 py-1.5 rounded-full border border-gray-200">
                    <input
                        type="text"
                        placeholder="통합 검색..."
                        className="bg-transparent text-sm text-gray-700 placeholder-gray-400 focus:outline-none w-32 lg:w-48"
                    />
                    <button className="text-gray-500 hover:text-blue-600">
                        <Search className="w-4 h-4" />
                    </button>
                </div>

                {/* Mobile Menu Toggle */}
                <div className="md:hidden text-gray-600">
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="focus:outline-none p-2"
                        aria-label="Toggle menu"
                    >
                        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {isOpen && (
                <div className="md:hidden bg-white border-t border-gray-100">
                    <div className="flex flex-col px-4 pt-2 pb-4 space-y-1">
                        {NAV_ITEMS.map((item) => (
                            <a
                                key={item.label}
                                href={item.href}
                                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-900 hover:bg-gray-50"
                            >
                                {item.label}
                            </a>
                        ))}
                    </div>
                </div>
            )}
        </header>
    );
}
