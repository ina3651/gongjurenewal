import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbProps {
    pageName?: string;
}

export default function Breadcrumb({ pageName = "Current Page" }: BreadcrumbProps) {
    return (
        <nav className="flex items-center text-sm text-gray-500 mb-6" aria-label="Breadcrumb">
            <a href="/" className="hover:text-blue-600 flex items-center transition-colors">
                <Home className="w-4 h-4 mr-1" />
                Home
            </a>
            <ChevronRight className="w-4 h-4 mx-2 text-gray-400" />
            <span className="text-gray-900 font-medium" aria-current="page">
                {pageName}
            </span>
        </nav>
    );
}
