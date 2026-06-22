// services/articleService.ts

export interface Article {
    id: number;
    title: string;
    content: string;
    image: string;
    date: string;
    source: string;
}

const articles: Record<number, Article> = {
    1: {
        id: 1,
        title: "Optimizing Your Nutrition",
        content: "A balanced diet rich in fresh produce is the cornerstone of great health. By prioritizing colorful fruits and vegetables like kiwis, oranges, and berries, you provide your body with the essential vitamins and antioxidants needed to boost your immune system and maintain steady energy levels throughout the day.",
        image: "https://images.unsplash.com/photo-1574482620826-40685ca5ebd2?q=80&w=600",
        date: "03-11-2026",
        source: "NutriGuide"
    },
    2: {
        id: 2,
        title: "Mastering Your Morning Run",
        content: "Starting your day with a morning run offers far more than just calorie burn—it sets the tone for your entire day. Early cardiovascular exercise helps synchronize your circadian rhythm, promoting better sleep quality the following night. A run in a natural environment, whether through a park or along a trail, has been shown to lower stress levels and enhance mood through the release of endorphins. Your brain benefits too: mental clarity, focus, and problem-solving skills are noticeably sharper after even a short session. Regular morning runs strengthen your heart, reducing resting heart rate and improving circulation. Over time, endurance increases, making everyday activities feel easier. A light jog can gently wake your muscles, while a steady sprint challenges your cardiovascular system and builds stamina. Running outdoors also exposes you to sunlight, supporting healthy vitamin D levels. The rhythmic movement acts as a natural meditation, helping reduce anxiety and clear your mind. Your lungs become more efficient, improving oxygen intake and energy levels. Morning runs can foster consistency, turning exercise into a daily habit rather than a chore. You may notice improvements in posture, muscle tone, and overall body composition. Social runs or group jogs add an element of motivation and community. Finally, the combination of physical exertion and mental rejuvenation creates a sense of accomplishment that can last well into the day, making morning runs a powerful tool for both body and mind.",
        image: "https://images.unsplash.com/photo-1494597564530-871f2b93ac55?q=80&w=1113&auto=format&fit=crop&ixlib=rb-4.1.0",
        date: "07-03-2026",
        source: "FitLife"
    },
    3: {
        id: 3,
        title: "Importance of Hydration",
        content: "Water is essential for every function in your body. Drinking at least 2L of water a day improves skin health, brain function, and physical performance.",
        image: "https://images.unsplash.com/photo-1444312645910-ffa973656eba?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0",
        date: "08-03-2026",
        source: "HealthLine"
    },
    4: {
        id: 4,
        title: "Benefits of Deep Sleep",
        content: "During deep sleep, your body repairs tissues and strengthens the immune system. Lack of REM sleep can lead to fatigue and decreased cognitive focus.",
        image: "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0",
        date: "09-03-2026",
        source: "SleepCenter"
    }
};

export const getArticleById = (id: number): Article | null => {
    return articles[id] || null;
};