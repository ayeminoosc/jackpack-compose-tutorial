// Import all chapter data
// Chapters are loaded via script tags in index.html

const chaptersData = [
    chapter01,
    chapter02,
    chapter03,
    chapter04,
    chapter05,
    chapter06,
    chapter07,
    chapter08,
    chapter09,
    chapter10,
    chapter11,
    chapter12,
    chapter13,
    chapter14,
    chapter15
];

const badges = [
    { id: 1, icon: "🚀", name: "Compose Pioneer", description: "Complete Introduction chapter" },
    { id: 2, icon: "🏗️", name: "Layout Master", description: "Complete Layouts chapter" },
    { id: 3, icon: "🎯", name: "State Champion", description: "Complete State Management chapter" },
    { id: 4, icon: "🎨", name: "Component Creator", description: "Complete Material Components chapter" },
    { id: 5, icon: "📜", name: "List Master", description: "Complete Lists chapter" },
    { id: 6, icon: "🧭", name: "Navigator", description: "Complete Navigation chapter" },
    { id: 7, icon: "🏛️", name: "Architect", description: "Complete MVVM Architecture chapter" },
    { id: 8, icon: "💾", name: "Data Expert", description: "Complete Data Layer chapter" },
    { id: 9, icon: "💉", name: "DI Master", description: "Complete Dependency Injection chapter" },
    { id: 10, icon: "✨", name: "Animator", description: "Complete Animations chapter" },
    { id: 11, icon: "🎨", name: "Theme Designer", description: "Complete Theming chapter" },
    { id: 12, icon: "🧪", name: "Test Expert", description: "Complete Testing chapter" },
    { id: 13, icon: "🔧", name: "Advanced Developer", description: "Complete Advanced Patterns chapter" },
    { id: 14, icon: "⚡", name: "Performance Pro", description: "Complete Performance chapter" },
    { id: 15, icon: "🏆", name: "Compose Master", description: "Complete Best Practices chapter" },
    { id: 16, icon: "🔥", name: "Hot Streak", description: "Complete 5 chapters in a row" },
    { id: 17, icon: "💎", name: "Perfect Score", description: "Get 100% on any quiz" },
    { id: 18, icon: "⚡", name: "Speed Demon", description: "Complete a chapter in under 10 minutes" },
    { id: 19, icon: "🌟", name: "Half Way", description: "Complete 8 chapters" },
    { id: 20, icon: "👑", name: "Completionist", description: "Complete all 15 chapters" }
];

const totalXPAvailable = chaptersData.reduce((sum, chapter) => sum + chapter.xp, 0);

function getChapterById(id) {
    return chaptersData.find(c => c.id === id);
}

function getNextChapter(currentId) {
    return chaptersData.find(c => c.id === currentId + 1);
}