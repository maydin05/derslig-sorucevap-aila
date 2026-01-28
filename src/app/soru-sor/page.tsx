import Header from "@/components/Header";
import AskQuestionForm from "@/components/AskQuestionForm";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default function AskQuestionPage() {
    return (
        <main className="min-h-screen bg-[#f0f4f7] p-8">
            <div className="max-w-4xl mx-auto">
                <div className="mb-6 flex items-center gap-2 text-gray-500 font-bold text-sm">
                    <Link href="/" className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded-full hover:bg-gray-300 transition-colors">
                        <ChevronLeft size={20} className="text-gray-600" />
                    </Link>
                    <span>Soru Cevap</span>
                </div>
                <Header title="Soru & Cevap Soru Sor" />
                <AskQuestionForm />
            </div>
        </main>
    );
}
