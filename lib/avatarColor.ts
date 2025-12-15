const gradients = [
    "from-blue-500 to-purple-500",
    "from-indigo-500 to-purple-600",
    "from-purple-500 to-pink-500",
    "from-blue-400 via-purple-500 to-pink-500",
    "from-cyan-500 to-indigo-500",
    "from-fuchsia-500 to-pink-500",

    "from-rose-500 to-pink-500",
    "from-violet-500 to-purple-600",
    "from-sky-500 to-indigo-500",
    "from-teal-500 to-cyan-500",
    "from-emerald-500 to-teal-500",
    "from-blue-500 to-sky-500",

    "from-orange-500 to-rose-500",
    "from-yellow-400 to-orange-500",
    "from-lime-500 to-emerald-500",

    "from-indigo-500 via-purple-500 to-pink-500",
    "from-cyan-500 via-sky-500 to-indigo-500",
    "from-emerald-500 via-teal-500 to-cyan-500",
    "from-rose-500 via-fuchsia-500 to-purple-600",
];

// simple string hash → stable index
function hashString(str: string) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    return Math.abs(hash);
}

export function getAvatarGradient(seed: string) {
    const index = hashString(seed) % gradients.length;
    return gradients[index];
}
