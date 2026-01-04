"use client";

import { useState } from "react";
import { NOTICE_DATA } from "@/lib/constants";
import { FileText, Megaphone, Bell } from "lucide-react";

export default function NoticeBoard() {
    const [activeTab, setActiveTab] = useState<"all" | "notice" | "letter">("all");

    const filteredData = NOTICE_DATA.filter((item) => {
        if (activeTab === "all") return true;
        return item.category === activeTab;
    });

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden h-full flex flex-col">
            {/* Header & Tabs */}
            <div className="border-b border-gray-100 p-4 pb-0">
                <div className="flex space-x-6">
                    <button
                        onClick={() => setActiveTab("all")}
                        className={`pb-3 text-sm font-semibold transition-colors relative ${activeTab === "all" ? "text-blue-900" : "text-gray-500 hover:text-gray-700"
                            }`}
                    >
                        전체
                        {activeTab === "all" && (
                            <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-900 rounded-t-full"></div>
                        )}
                    </button>
                    <button
                        onClick={() => setActiveTab("notice")}
                        className={`pb-3 text-sm font-semibold transition-colors relative ${activeTab === "notice" ? "text-blue-900" : "text-gray-500 hover:text-gray-700"
                            }`}
                    >
                        공지사항
                        {activeTab === "notice" && (
                            <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-900 rounded-t-full"></div>
                        )}
                    </button>
                    <button
                        onClick={() => setActiveTab("letter")}
                        className={`pb-3 text-sm font-semibold transition-colors relative ${activeTab === "letter" ? "text-blue-900" : "text-gray-500 hover:text-gray-700"
                            }`}
                    >
                        가정통신문
                        {activeTab === "letter" && (
                            <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-900 rounded-t-full"></div>
                        )}
                    </button>
                </div>
            </div>

            {/* List */}
            <div className="p-4 flex-1 overflow-y-auto">
                <ul className="space-y-3">
                    {filteredData.length > 0 ? (
                        filteredData.map((item) => (
                            <li key={item.id} className="group flex items-start space-x-3 cursor-pointer">
                                <div className={`mt-0.5 shrink-0 ${item.category === 'notice' ? 'text-blue-500' : 'text-green-500'}`}>
                                    {item.category === 'notice' ? <Megaphone className="w-4 h-4" /> : <FileText className="w-4 h-4" />}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm text-gray-800 group-hover:text-blue-700 group-hover:underline truncate transition-colors">
                                        {item.title}
                                    </p>
                                    <p className="text-xs text-gray-400 mt-0.5">{item.date}</p>
                                </div>
                            </li>
                        ))
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-gray-400 py-8">
                            <Bell className="w-8 h-8 mb-2 opacity-20" />
                            <span className="text-sm">게시물이 없습니다.</span>
                        </div>
                    )}
                </ul>
            </div>

            {/* Footer / More Link */}
            <div className="p-3 bg-gray-50 border-t border-gray-100 text-right">
                <a href="/news" className="text-xs font-medium text-gray-500 hover:text-blue-700 transition-colors">
                    더보기 +
                </a>
            </div>
        </div>
    );
}
