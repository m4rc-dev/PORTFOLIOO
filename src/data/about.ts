import type { Locale } from "../i18n";

export const aboutCopy = {
  en: {
    greeting: "Hi, I'm Marcelo Cagara.",
    before: "I build",
    between: "work with",
    after: "and care about",
    subjects: ["web apps", "REST APIs", "full-stack applications"],
    tools: ["React", "Next.js", "Python", "Node.js"],
    qualities: ["privacy", "usability", "small details"],
    changeSubject: "Explore my projects",
    changeTool: "Explore my tools",
    changeQuality: "Explore what I care about",
  },
  hi: {
    greeting: "नमस्ते, मैं मार्सेलो कगारा हूँ।",
    before: "मैं सोचता हूँ",
    between: " में, बनाता हूँ",
    after: " से, और परवाह करता हूँ",
    subjects: ["इंटरफ़ेस", "संभावनाओं"],
    tools: ["React", "Next.js", "Python", "Node.js"],
    qualities: ["अनुभव की", "बारीकियों की", "इंसानी पहलू की"],
    changeSubject: "मेरी सोच जानें",
    changeTool: "मेरे टूल जानें",
    changeQuality: "मेरी प्राथमिकताएँ जानें",
  },
} satisfies Record<Locale, object>;
