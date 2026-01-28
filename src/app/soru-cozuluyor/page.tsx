"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Sparkles, BrainCircuit } from 'lucide-react';
import Header from "@/components/Header";

export default function LoadingPage() {
    const router = useRouter();

    useEffect(() => {
        const timer = setTimeout(() => {
            // Mock redirect to a detail page with ID 1
            router.push('/soru/1?aila=true');
        }, 3000);

        return () => clearTimeout(timer);
    }, [router]);

    return (
        <main className="min-h-screen bg-[#f0f4f7] p-8">
            <div className="max-w-4xl mx-auto">
                <Header />

                <div className="bg-white p-12 rounded-2xl shadow-sm text-center min-h-[400px] flex flex-col items-center justify-center">
                    <div className="relative mb-8">
                        <div className="absolute inset-0 bg-purple-100 rounded-full animate-ping opacity-20"></div>
                        <div className="w-24 h-24 bg-gradient-to-tr from-purple-100 to-indigo-100 rounded-full flex items-center justify-center relative z-10">
                            <BrainCircuit size={48} className="text-purple-600 animate-pulse" />
                        </div>
                        <div className="absolute -top-2 -right-2">
                            <Sparkles size={24} className="text-yellow-400 animate-bounce" />
                        </div>
                    </div>

                    <h2 className="text-2xl font-bold text-gray-900 mb-2">AILA Sorunu İnceliyor</h2>
                    <p className="text-gray-500 text-lg">Senin için en iyi çözümü hazırlıyorum...</p>

                    <div className="mt-8 w-64 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-purple-500 to-indigo-600 animate-[loading_2s_ease-in-out_infinite] w-1/2 rounded-full"></div>
                    </div>

                    <style jsx>{`
                @keyframes loading {
                    0% { transform: translateX(-100%); }
                    50% { transform: translateX(100%); }
                    100% { transform: translateX(-100%); }
                }
            `}</style>
                </div>
            </div>
        </main>
    );
}
