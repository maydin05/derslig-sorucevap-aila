import { Question } from '@/data/mockQuestions';
import { MessageSquare, Clock, Trophy } from 'lucide-react';
import Link from 'next/link';

interface QuestionCardProps {
    question: Question;
}

export default function QuestionCard({ question }: QuestionCardProps) {
    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex flex-col sm:flex-row justify-between items-start mb-4 gap-2 sm:gap-0">
                <div className="w-full sm:w-auto">
                    <span className="text-gray-500 text-sm font-medium">{question.category}</span>
                    <h3 className="text-lg font-bold text-gray-900 mt-1 break-words">{question.text}</h3>
                </div>
                <div className="flex items-center text-gray-400 text-sm gap-4 flex-shrink-0 whitespace-nowrap mt-2 sm:mt-0 self-start sm:self-auto">
                    <div className="flex items-center gap-1">
                        <MessageSquare size={16} />
                        <span>{question.stats.answers} Cevap</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <Clock size={16} />
                        <span>{question.stats.timeAgo}</span>
                    </div>
                </div>
            </div>

            <div className="mt-4 flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${question.author.avatarColor} text-lg font-bold overflow-hidden border-2 border-white shadow-sm`}>
                        {/* Mock Avatar Image or Initials */}
                        <span className="currentColor">{question.author.name.charAt(0)}</span>
                    </div>
                    <div>
                        <div className="text-sm font-bold text-gray-800">{question.author.name}</div>
                        <div className="flex items-center gap-1 text-xs text-secondary font-medium text-[#00BCD4]">
                            <Trophy size={12} fill="currentColor" />
                            <span className="font-bold">{question.author.points}</span>
                            <span className="text-gray-400">•</span>
                            <span className="text-gray-500">{question.author.level}</span>
                        </div>
                    </div>
                </div>
                <Link href={`/soru/${question.id}`}>
                    <button className="bg-[#1CABBC] hover:bg-[#179BA8] text-white px-6 py-2 rounded-full font-bold text-sm transition-all shadow-sm hover:shadow-md">
                        Cevapla
                    </button>
                </Link>
            </div>
        </div>
    );
}
