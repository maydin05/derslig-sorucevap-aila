import Header from '@/components/Header';
import QuestionList from '@/components/QuestionList';

export default function Home() {
    return (
        <main className="min-h-screen bg-[#F0F4F7] p-8">
            <div className="max-w-4xl mx-auto">
                <Header />
                <QuestionList />
            </div>
        </main>
    );
}
