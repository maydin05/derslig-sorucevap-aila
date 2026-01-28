import Link from 'next/link';

interface HeaderProps {
    title?: string;
}

export default function Header({ title = "Soru & Cevap" }: HeaderProps) {
    return (
        <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    {/* DL Logo Removed */}
                </div>

                <div className="flex items-center gap-3 pl-6">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-bold text-gray-900">Mehmet Aydın</p>
                        <p className="text-xs text-gray-500">8. Sınıf • Şampiyonlar Ligi</p>
                    </div>
                    <div className="w-10 h-10 bg-[#FFD700] rounded-full flex items-center justify-center text-yellow-800 font-bold text-lg border-2 border-white shadow-sm cursor-pointer hover:scale-105 transition-transform">
                        MA
                    </div>
                </div>
            </div>
            <h1 className="text-[28px] font-extrabold mb-4 text-black tracking-tight">{title}</h1>
            <div className="flex flex-wrap gap-3">
                <Link href="/soru-sor">
                    <button className="bg-[#E91E63] hover:bg-[#D81B60] text-white font-bold py-2.5 px-8 rounded-full transition-all shadow-sm hover:shadow-md text-[15px]">
                        Soru Sor
                    </button>
                </Link>
                <Link href="/">
                    <button className="bg-[#1CABBC] hover:bg-[#0097A7] text-white font-bold py-2.5 px-8 rounded-full transition-all shadow-sm hover:shadow-md text-[15px]">
                        Sorularım
                    </button>
                </Link>
                <button className="bg-[#1CABBC] hover:bg-[#0097A7] text-white font-bold py-2.5 px-8 rounded-full transition-all shadow-sm hover:shadow-md text-[15px]">
                    Cevaplarım
                </button>
                <button className="bg-[#1CABBC] hover:bg-[#0097A7] text-white font-bold py-2.5 px-8 rounded-full transition-all shadow-sm hover:shadow-md text-[15px]">
                    Yardım
                </button>
            </div>
        </div>
    );
}
