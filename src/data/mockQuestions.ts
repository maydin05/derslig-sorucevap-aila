export type Question = {
  id: number;
  category: string;
  text: string;
  author: {
    name: string;
    level: string; // e.g., "Çaylak Ligi", "Süper Lig"
    points: number;
    avatarColor: string; // For mock avatar background
  };
  stats: {
    answers: number;
    timeAgo: string;
  };
  likes?: number; // New field for likes
  hasAilaSolution?: boolean; // New field to track if AILA has already answered
};

export const mockQuestions: Question[] = [
  {
    id: 1,
    author: {
      name: "Mehmet Aydın",
      level: "Şampiyonlar Ligi",
      points: 1250,
      avatarColor: "bg-[#FFD700] text-yellow-800",
    },
    category: "8. Sınıf / Matematik",
    text: "Üzerlerinde 8'in tam sayı kuvvetlerinin yazılı olduğu aşağıdaki kartlardan yeteri kadar bulunmaktadır. Buna göre Hakan, boyunu kartlardaki üslü ifadelerle belirtmek için en az kaç adet kart kullanmalıdır?",
    likes: 124,
    stats: {
      answers: 0,
      timeAgo: "1 saat önce",
    },
    hasAilaSolution: false,
  },
  {
    id: 2,
    author: {
      name: "Mehmet Aydın",
      level: "Şampiyonlar Ligi",
      points: 1250,
      avatarColor: "bg-[#FFD700] text-yellow-800",
    },
    category: "8. Sınıf / Türkçe",
    text: "Fiilimsiler konusunu bir türlü anlayamıyorum, özellikle zarf-fiil eklerini nasıl ayırt edebilirim?",
    likes: 45,
    stats: {
      answers: 1, // Sadece AILA cevabı var
      timeAgo: "15 dakika önce",
    },
    hasAilaSolution: true,
  },
  {
    id: 3,
    category: "8. Sınıf / Fen Bilimleri",
    text: "Mevsimlerin oluşumunda eksen eğikliğinin etkisi nedir? Detaylı açıklar mısınız?",
    author: {
      name: "Can Demir",
      level: "Süper Lig",
      points: 890,
      avatarColor: "bg-blue-100 text-blue-600",
    },
    stats: {
      answers: 5,
      timeAgo: "1 saat önce",
    },
    hasAilaSolution: false,
  },
];
