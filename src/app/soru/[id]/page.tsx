import Header from "@/components/Header";
import { ChevronLeft, CheckCircle2, ThumbsUp, ThumbsDown, Sparkles, User } from "lucide-react";
import Link from "next/link";
import { mockQuestions } from "@/data/mockQuestions";
import { mockAnswers } from "@/data/mockAnswers";
import { notFound } from "next/navigation";
import UrlCleaner from "@/components/UrlCleaner";

export default async function QuestionDetailPage({
    params,
    searchParams,
}: {
    params: Promise<{ id: string }>,
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
    const { id } = await params;
    const { aila } = await searchParams;

    const questionId = parseInt(id);
    const question = mockQuestions.find(q => q.id === questionId);

    if (!question) {
        notFound();
    }

    const questionAnswers = mockAnswers.filter(a => a.questionId === questionId);
    const isAilaTriggered = aila === 'true';
    const showAilaSolution = question.hasAilaSolution || isAilaTriggered;
    const isOwner = question.author.name === "Mehmet Aydın";

    return (
        <main className="min-h-screen bg-[#f0f4f7] p-8">
            {/* Clean the URL if AILA triggered it mockly */}
            {isAilaTriggered && <UrlCleaner />}

            <div className="max-w-4xl mx-auto">
                <div className="mb-6 flex items-center gap-2 text-gray-500 font-bold text-sm">
                    <Link href="/" className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded-full hover:bg-gray-300 transition-colors">
                        <ChevronLeft size={20} className="text-gray-600" />
                    </Link>
                    <span>Soru Cevap</span>
                </div>

                <Header />

                <div className="grid gap-6">
                    {/* Soru Detayı */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm relative">
                        <div className="flex items-start justify-between mb-6">
                            <div className="flex items-center gap-4">
                                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl ${question.author.avatarColor}`}>
                                    {question.author.name.charAt(0)}
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900">{question.author.name}</h3>
                                    <span className="text-sm text-gray-500">{question.category}</span>
                                </div>
                            </div>
                            <button className="bg-[#E91E63] hover:bg-[#D81559] text-white px-6 py-2 rounded-full font-bold text-sm transition-colors shadow-sm">
                                Bildir
                            </button>
                        </div>

                        <p className="text-gray-800 text-lg font-medium leading-relaxed mb-6">
                            {question.text}
                        </p>

                        <div className="bg-gray-50 rounded-xl p-8 flex items-center justify-center border-2 border-dashed border-gray-200 min-h-[200px]">
                            <span className="text-gray-400 font-medium">Kullanıcı Soru Görseli</span>
                        </div>
                    </div>

                    {/* AILA Aksiyonu - Sadece çözüm yoksa ve Kullanıcı kendi sorusuysa göster */}
                    {!showAilaSolution && isOwner && (
                        <Link href="/soru-cozuluyor" className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-4 rounded-xl shadow-md hover:shadow-lg transition-all hover:scale-[1.01] flex items-center justify-center gap-3 font-bold text-lg group">
                            <div className="bg-white/20 p-2 rounded-full">
                                <Sparkles size={24} className="group-hover:animate-pulse" />
                            </div>
                            AILA Çözsün
                        </Link>
                    )}

                    {/* AILA Çözümü */}
                    {showAilaSolution && (
                        <div className="bg-white rounded-2xl shadow-sm overflow-hidden border-2 border-purple-100">
                            <div className="bg-gradient-to-r from-purple-50 to-indigo-50 p-6 border-b border-purple-100 flex items-center gap-3">
                                <div className="bg-white p-2 rounded-full shadow-sm">
                                    <Sparkles size={24} className="text-purple-600" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold text-gray-900">AILA Çözümü</h2>
                                    <p className="text-purple-600 text-sm font-medium">Yapay Zeka Destekli Anlatım</p>
                                </div>
                            </div>

                            <div className="p-8">
                                <div className="prose max-w-none text-gray-800">
                                    {question.id === 1 ? (
                                        <>
                                            <p className="mb-4">Harika bir soru! İki kare farkı özdeşliğini kullanarak bu işlemi akıldan bile yapabiliriz. Gel adım adım bakalım.</p>

                                            <div className="bg-green-50 p-6 rounded-xl border border-green-100 mb-6">
                                                <h4 className="font-bold text-green-800 mb-2 flex items-center gap-2">
                                                    <CheckCircle2 size={18} />
                                                    Özdeşlik Kuralı:
                                                </h4>
                                                <p className="font-mono text-green-900 text-lg">a² - b² = (a - b) . (a + b)</p>
                                            </div>

                                            <h4 className="font-bold text-gray-900 mb-3">Çözüm Adımları:</h4>
                                            <ol className="list-decimal list-inside space-y-3 mb-6">
                                                <li>Sorudaki sayıları özdeşliğe yerleştirelim: <span className="font-bold">a = 102</span> ve <span className="font-bold">b = 98</span></li>
                                                <li>Formülü uygulayalım: <span className="font-mono bg-gray-100 px-2 py-1 rounded">(102 - 98) . (102 + 98)</span></li>
                                                <li>Parantez içlerini hesaplayalım:
                                                    <ul className="list-disc list-inside ml-6 mt-2 text-gray-600">
                                                        <li>102 - 98 = <span className="font-bold text-black">4</span></li>
                                                        <li>102 + 98 = <span className="font-bold text-black">200</span></li>
                                                    </ul>
                                                </li>
                                                <li>Sonucu çarpalım: <span className="font-bold text-xl text-purple-600">4 . 200 = 800</span></li>
                                            </ol>

                                            <p className="font-bold text-lg">Cevap: 800</p>
                                        </>
                                    ) : question.id === 2 ? (
                                        <>
                                            <p className="mb-4">Fiilimsiler (Eylemsiler), fiil kök veya gövdelerine getirilen özel eklerle türetilen, ancak fiil özelliklerini tam olarak göstermeyen sözcüklerdir. Zarf-fiilleri ayırt etmek için şu ipuçlarını kullanabilirsin:</p>

                                            <div className="bg-purple-50 p-4 rounded-xl border border-purple-100 mb-6">
                                                <h4 className="font-bold text-purple-800 mb-2 flex items-center gap-2">
                                                    <Sparkles size={18} />
                                                    Kodlama İpucu:
                                                </h4>
                                                <p className="text-purple-900 italic">
                                                    "Kenyalı Asiye İnce İp Arak Dıkça..."
                                                </p>
                                            </div>

                                            <p className="mb-4">Zarf-fiiller cümlede genellikle <strong>Zarf Tümleci</strong> görevinde kullanılır ve yükleme sorulan aşağıdaki sorulara cevap verir:</p>

                                            <ul className="list-disc list-inside space-y-2 mb-6 text-gray-700">
                                                <li><strong>Nasıl?</strong> (Durum belirtir)</li>
                                                <li><strong>Ne zaman?</strong> (Zaman belirtir)</li>
                                            </ul>

                                            <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-100 text-sm text-yellow-800">
                                                <span className="font-bold">Örnek:</span> "Koşarak eve geldi." &rarr; Nasıl geldi? "Koşarak" (-arak eki, Zarf-fiil).
                                            </div>
                                        </>
                                    ) : (
                                        <p>Bu soru için AILA çözümü başarıyla oluşturuldu.</p>
                                    )}
                                </div>

                                <div className="mt-8 pt-8 border-t border-gray-100">
                                    <p className="text-center text-gray-500 mb-4 font-medium">Bu çözüm yardımcı oldu mu?</p>
                                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                                        <div className="flex flex-col items-center gap-1 w-full sm:w-auto">
                                            <button className="flex items-center justify-center gap-2 px-6 py-2 bg-gray-50 hover:bg-green-50 text-gray-600 hover:text-green-600 rounded-full transition-colors border border-gray-200 hover:border-green-200 group w-full sm:w-auto">
                                                <ThumbsUp size={20} className="group-hover:scale-110 transition-transform" />
                                                <span>Evet, Teşekkürler</span>
                                            </button>
                                            <span className="text-xs text-green-600 font-medium">+128 Öğrenci, 32 Öğretmen</span>
                                        </div>

                                        <div className="flex flex-col items-center gap-1 w-full sm:w-auto">
                                            <button className="flex items-center justify-center gap-2 px-6 py-2 bg-gray-50 hover:bg-red-50 text-gray-600 hover:text-red-600 rounded-full transition-colors border border-gray-200 hover:border-red-200 group w-full sm:w-auto">
                                                <ThumbsDown size={20} className="group-hover:scale-110 transition-transform" />
                                                <span>Hayır, Anlamadım</span>
                                            </button>
                                            <span className="text-xs text-red-500 font-medium">12 Öğrenci, 2 Öğretmen</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Kullanıcı Cevapları */}
                    {questionAnswers.length > 0 && (
                        <div className="space-y-4">
                            <h3 className="font-bold text-gray-900 text-lg px-2">Cevaplar ({questionAnswers.length})</h3>
                            {questionAnswers.map((answer) => (
                                <div key={answer.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="flex items-center gap-3">
                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${answer.author.avatarColor}`}>
                                                {answer.author.name.charAt(0)}
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-gray-900 text-sm">{answer.author.name}</h4>
                                                <span className="text-xs text-gray-500">{answer.author.level}</span>
                                            </div>
                                        </div>
                                        <span className="text-xs text-gray-400">{answer.date}</span>
                                    </div>

                                    <p className="text-gray-700 leading-relaxed mb-4">{answer.text}</p>

                                    <div className="flex items-center gap-4 border-t border-gray-50 pt-4">
                                        <button className="flex items-center gap-1 text-gray-400 hover:text-green-600 text-xs font-bold transition-colors">
                                            <ThumbsUp size={16} />
                                            Faydalı Buldum
                                        </button>
                                        {answer.isBestAnswer && (
                                            <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-bold flex items-center gap-1">
                                                <CheckCircle2 size={12} />
                                                En İyi Cevap
                                            </span>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Manuel Cevap Gönderme Formu - Sadece kullanıcı kendi sorusu değilse görünür */}
                    {!isOwner && (
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <h3 className="font-bold text-gray-900 text-lg mb-4">Cevap Gönderin</h3>
                            <div className="relative">
                                <textarea
                                    className="w-full h-32 p-4 border border-gray-200 rounded-xl resize-none focus:outline-none focus:border-[#1CABBC] focus:ring-1 focus:ring-[#1CABBC] transition-all text-gray-700 bg-gray-50"
                                    placeholder="Cevabınızı açıklamasıyla birlikte giriniz..."
                                ></textarea>
                                <div className="absolute bottom-4 right-4 text-xs text-gray-400">
                                    Maksimum 500 karakter
                                </div>
                            </div>
                            <div className="flex items-center justify-between mt-4">
                                <button className="bg-[#E91E63] hover:bg-[#D81559] text-white px-6 py-3 rounded-full font-bold text-sm transition-colors shadow-sm flex items-center gap-2">
                                    <div className="w-5 h-5 flex items-center justify-center">
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                                            <circle cx="12" cy="13" r="4"></circle>
                                        </svg>
                                    </div>
                                    Fotoğraf
                                </button>
                                <button className="bg-[#1CABBC] hover:bg-[#179BA8] text-white px-8 py-3 rounded-full font-bold text-sm transition-colors shadow-sm">
                                    Gönder
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
}
