import { mockQuestions } from '../data/mockQuestions';
import QuestionCard from './QuestionCard';

export default function QuestionList() {
    return (
        <div className="space-y-4">
            <div className="bg-white p-5 rounded-2xl shadow-sm border-none">
                <h2 className="text-lg font-extrabold text-black">Cevaplanmayı bekleyen sorular</h2>
            </div>
            <div className="space-y-4">
                {mockQuestions.map((q) => (
                    <QuestionCard key={q.id} question={q} />
                ))}
            </div>
        </div>
    );
}
