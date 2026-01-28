export type Answer = {
    id: number;
    questionId: number;
    text: string;
    author: {
        name: string;
        level: string;
        avatarColor: string;
    };
    date: string;
    isBestAnswer?: boolean;
};

export const mockAnswers: Answer[] = [
    // Answer for Question 3 (Fen Bilimleri - Mevsimler)
    {
        id: 1,
        questionId: 3,
        text: "Eğiklik olmasaydı her yere ışık hep aynı açıyla gelirdi.",
        author: {
            name: "Ayşe Yılmaz",
            level: "Süper Lig",
            avatarColor: "bg-purple-100 text-purple-600"
        },
        date: "10 dakika önce",
        isBestAnswer: true
    },
    {
        id: 2,
        questionId: 3,
        text: "Eksen eğikliği 23 derece 27 dakikadır.",
        author: {
            name: "Mehmet Demir",
            level: "Elit Ligi",
            avatarColor: "bg-blue-100 text-blue-600"
        },
        date: "5 dakika önce"
    },
    {
        id: 4,
        questionId: 3,
        text: "Eksen eğikliği (23 derece 27 dakika) sayesinde güneş ışınlarının geliş açısı yıl boyunca değişir. Bu da mevsimlerin oluşmasını sağlar.",
        author: {
            name: "Ali Veli",
            level: "Profesör Ligi",
            avatarColor: "bg-orange-100 text-orange-600"
        },
        date: "45 dakika önce"
    },
    {
        id: 5,
        questionId: 3,
        text: "Eğer eksen eğikliği olmasaydı, güneş ışınları hep aynı açıyla gelirdi ve mevsimler oluşmazdı, hep aynı mevsim yaşanırdı.",
        author: {
            name: "Selin Kaya",
            level: "Süper Lig",
            avatarColor: "bg-red-100 text-red-600"
        },
        date: "30 dakika önce",
        isBestAnswer: true
    }
];
