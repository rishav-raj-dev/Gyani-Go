
export const currentUser = {
    id: "u1",
    username: "Player101",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix", // Placeholder
    coins: 150,
    ratings: {
        space: 350,
        animals: 420,
        science: 280,
        sports: 310,
    },
    league: "Gold",
    streak: 5,
    wins: 42,
    losses: 12,
    gamesPlayed: 54,
    badges: ["Speedster", "Math Whiz", "Explorer"],
    trophies: ["Tournament Winner 2024"],
    friends: ["u2", "u3"],
};

export const challenges = [
    {
        id: "c1",
        title: "Daily Login",
        description: "Log in to the app today.",
        reward: 10,
        progress: 1,
        total: 1,
        isCompleted: true,
        type: "Daily",
    },
    {
        id: "c2",
        title: "Play a Game",
        description: "Play any game mode.",
        reward: 20,
        progress: 0,
        total: 1,
        isCompleted: false,
        type: "Daily",
    },
    {
        id: "c3",
        title: "Win a Game",
        description: "Win any game mode.",
        reward: 50,
        progress: 0,
        total: 1,
        isCompleted: false,
        type: "Daily",
    },
    {
        id: "c4",
        title: "Win 3 Games",
        description: "Win 3 games in a single day.",
        reward: 100,
        progress: 1,
        total: 3,
        isCompleted: false,
        type: "Daily",
    },
    {
        id: "c5",
        title: "3-Day Streak",
        description: "Play for 3 days in a row.",
        reward: 100,
        progress: 3,
        total: 3,
        isCompleted: true,
        type: "Streak",
    },
    {
        id: "c6",
        title: "5-Day Streak",
        description: "Play for 5 days in a row.",
        reward: 200,
        progress: 5,
        total: 5,
        isCompleted: true,
        type: "Streak",
    },
    {
        id: "c7",
        title: "7-Day Streak",
        description: "Play for 7 days in a row.",
        reward: 500,
        progress: 5,
        total: 7,
        isCompleted: false,
        type: "Streak",
    },
];

export const gameModes = [
    {
        id: "m1",
        title: "Quiz Challenge",
        image: "❓",
        description: "Test your knowledge with fun quizzes!",
        status: "Play Now",
    },
    {
        id: "m2",
        title: "Memory Match",
        image: "🧩",
        description: "Find the matching pairs as fast as you can.",
        status: "Coming Soon",
    },
    {
        id: "m3",
        title: "Speed Run",
        image: "⚡",
        description: "Race against the clock to solve puzzles.",
        status: "Coming Soon",
    },
    {
        id: "m4",
        title: "Word Scramble",
        image: "🔤",
        description: "Unscramble the letters to find the hidden words.",
        status: "Coming Soon",
    },
];

export const themes = [
    {
        id: "t1",
        title: "Space & Universe",
        image: "🚀",
        color: "bg-blue-500",
        description: "Stars, planets, and galaxies!",
    },
    {
        id: "t2",
        title: "Animals & Nature",
        image: "🦁",
        color: "bg-green-500",
        description: "Wild animals and beautiful nature.",
    },
    {
        id: "t3",
        title: "Science Lab",
        image: "🧪",
        color: "bg-purple-500",
        description: "Experiments, elements, and physics.",
    },
    {
        id: "t4",
        title: "Super Sports",
        image: "⚽",
        color: "bg-orange-500",
        description: "Football, basketball, and more!",
    },
];

export const friends = [
    {
        id: "u2",
        username: "SuperStar",
        avatar: "🌟",
        status: "Online",
        isInGame: false,
    },
    {
        id: "u3",
        username: "MegaMind",
        avatar: "🧠",
        status: "In Game",
        isInGame: true,
    },
    {
        id: "u4",
        username: "FastFox",
        avatar: "🦊",
        status: "Offline",
        isInGame: false,
    },
];

export const leaderboard = [
    { id: "u1", username: "Player101", rating: 1360, league: "Gold", avatar: "🦸" },
    { id: "u2", username: "SuperStar", rating: 1240, league: "Gold", avatar: "🌟" },
    { id: "u5", username: "CoolCat", rating: 1100, league: "Silver", avatar: "🐱" },
    { id: "u3", username: "MegaMind", rating: 1050, league: "Silver", avatar: "🧠" },
    { id: "u6", username: "TinyTiger", rating: 900, league: "Bronze", avatar: "🐯" },
];

export const friendRequests = [
    { id: "u7", username: "Newbie", avatar: "🐣", status: "Pending" },
];
