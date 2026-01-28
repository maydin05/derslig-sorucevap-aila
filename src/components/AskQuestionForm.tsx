"use client";

import { useState } from 'react';
import { Image as ImageIcon, Sparkles, ChevronDown } from 'lucide-react';
import Link from 'next/link';

export default function AskQuestionForm() {
    const [showDropdown, setShowDropdown] = useState(false);
    const [selectedSubject, setSelectedSubject] = useState("");
    const [hasImage, setHasImage] = useState(false);
    const [imageError, setImageError] = useState(false);

    const subjects = [
        "Matematik", "Türkçe", "Fen Bilimleri", "İngilizce", "Sosyal Bilgiler"
    ];

    return (
        <div className="bg-white p-8 rounded-2xl shadow-sm">
            <div className="mb-8">
                <p className="text-gray-800 text-[15px] font-medium leading-relaxed">
                    Cevabını aradığınız soruyu metin veya fotoğraf şeklinde sorabilirsiniz.
                </p>
                <p className="text-[#E91E63] text-[15px] font-bold mt-1">
                    Karşılıklı yıldızlaşanların üyelikleri silinecektir!
                </p>
            </div>

            <div className="flex flex-col gap-3 mb-6">
                <label className="flex items-center gap-3 cursor-pointer group">
                    <div className="relative flex items-center justify-center">
                        <input
                            type="radio"
                            name="category"
                            className="peer appearance-none w-5 h-5 border-2 border-gray-300 rounded-full checked:border-[#E91E63] checked:border-4 transition-all"
                            onChange={() => setShowDropdown(true)}
                        />
                    </div>
                    <span className="text-black font-medium text-[15px]">Ders</span>
                </label>

                {showDropdown && (
                    <div className="ml-8 relative w-64">
                        <select
                            className="w-full p-2.5 bg-white border border-gray-300 rounded-lg text-gray-700 font-medium focus:outline-none focus:border-[#E91E63] appearance-none cursor-pointer"
                            value={selectedSubject}
                            onChange={(e) => setSelectedSubject(e.target.value)}
                        >
                            <option value="" disabled>Ders Seçiniz</option>
                            {subjects.map(sub => (
                                <option key={sub} value={sub}>{sub}</option>
                            ))}
                        </select>
                        <div className="absolute right-3 top-3 pointer-events-none text-gray-500">
                            <ChevronDown size={18} />
                        </div>
                    </div>
                )}

                <label className="flex items-center gap-3 cursor-pointer group">
                    <div className="relative flex items-center justify-center">
                        <input
                            type="radio"
                            name="category"
                            className="peer appearance-none w-5 h-5 border-2 border-gray-300 rounded-full checked:border-[#E91E63] checked:border-4 transition-all"
                            onChange={() => setShowDropdown(false)}
                        />
                    </div>
                    <span className="text-black font-medium text-[15px]">Ders Dışı</span>
                </label>
            </div>

            <div className="flex justify-between items-center mb-4">
                <label className="text-black font-bold text-[16px]">Soru</label>
                <button
                    onClick={() => setHasImage(!hasImage)}
                    className="flex items-center gap-2 bg-[#E91E63] hover:bg-[#D81B60] text-white px-5 py-2 rounded-full font-bold text-sm transition-colors shadow-sm"
                >
                    <ImageIcon size={18} />
                    <span>Fotoğraf</span>
                </button>
            </div>

            {hasImage && (
                <div className={`mb-6 relative rounded-xl overflow-hidden border-2 border-dashed border-gray-200 bg-gray-50 ${imageError ? 'flex items-center justify-center h-48 text-gray-400' : ''}`}>
                    {!imageError ? (
                        <>
                            <img
                                src="https://derslig.com/assets/img/dummy-question.jpg"
                                alt="Soru Görseli"
                                className="w-full h-auto object-contain max-h-[400px]"
                                onError={() => setImageError(true)}
                            />
                            <div className="absolute top-0 left-0 w-full h-full bg-gray-100 flex items-center justify-center text-gray-400 -z-10">
                                <div className='text-center p-8'>
                                    <ImageIcon size={48} className="mx-auto mb-2 opacity-50" />
                                    <p>Örnek Soru Görseli</p>
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className='text-center p-8'>
                            <ImageIcon size={48} className="mx-auto mb-2 opacity-50" />
                            <p>Görsel Önizleme (Dummy)</p>
                        </div>
                    )}
                </div>
            )}

            <div className="mb-6">
                <textarea
                    placeholder="Açıklama"
                    className="w-full h-32 p-4 bg-white border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-[#E91E63] focus:border-transparent text-gray-700 placeholder-gray-300"
                ></textarea>
            </div>

            <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-4">
                    <Link href="/soru-cozuluyor">
                        <button className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white px-8 py-3 rounded-full font-bold text-[15px] transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
                            <Sparkles size={18} />
                            <span>AILA Çözsün</span>
                        </button>
                    </Link>

                    <button className="bg-[#00BCD4] hover:bg-[#00ACC1] text-white px-10 py-3 rounded-full font-bold text-[15px] transition-all shadow-sm hover:shadow-md">
                        Soru Sor
                    </button>
                    <Link href="/">
                        <button className="bg-[#E0E0E0] hover:bg-[#d5d5d5] text-gray-600 px-8 py-3 rounded-full font-bold text-[15px] transition-all">
                            Geri dön
                        </button>
                    </Link>
                </div>

                <div className="flex items-center gap-2 text-gray-500 text-sm bg-blue-50 p-3 rounded-lg border border-blue-100">
                    <Sparkles size={16} className="text-purple-600" />
                    <p>Sorularını <span className="font-bold text-purple-600">AILA</span> soru çözüm asistanına sorarak hızlı bir şekilde cevap alabilirsin!</p>
                </div>
            </div>
        </div>
    );
}
