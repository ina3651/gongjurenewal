export default function Footer() {
    return (
        <footer className="bg-gray-800 text-white py-12 mt-auto border-t border-gray-700">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
                    <div className="mb-8 md:mb-0">
                        <h3 className="text-xl font-bold mb-2 tracking-tight">공주고등학교</h3>
                        <div className="space-y-1 text-gray-400 text-sm">
                            <p>충청남도 공주시 공주고담길 2 (우편번호: 32537)</p>
                            <p>Tel: 041-855-1700 | Fax: 041-855-1709</p>
                            <p className="mt-4 text-xs opacity-60">
                                Copyright © Gongju High School. All rights reserved.
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-col items-center md:items-end space-y-4">
                        <div className="flex space-x-6 text-sm text-gray-400">
                            <a href="/privacy" className="hover:text-white transition-colors">개인정보처리방침</a>
                            <a href="/terms" className="hover:text-white transition-colors">이용약관</a>
                            <a href="/sitemap" className="hover:text-white transition-colors">사이트맵</a>
                        </div>

                        <a
                            href="/admissions"
                            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-full transition-colors flex items-center shadow-lg hover:shadow-xl"
                        >
                            입학 상담 (Admissions)
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
