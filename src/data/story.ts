export type Option = {
    text: string;
    next: string;
};

export type Scene = {
    video: string;
    text: string;
    options?: Option[];
    next?: string;
};

export const story: Record<string, Scene> = {
    videoIntro: {
        video: "/videos/intro.mp4",
        text: "Video de introducción",
        next: "intro"
    },

    intro: {
        video: "",
        text: "",
        options: [
            { text: "Ver escenario 1 ", next: "mal" },
            { text: "Ver escenario 2 ", next: "bien" },
            { text: "Ver conclusión", next: "conclusion" }
        ]
    },

    mal: {
        video: "/videos/mal.mp4",
        text: "Paul responde de forma defensiva.",
        next: "conclusion_mal"
    },

    bien: {
        video: "/videos/bien.mp4",
        text: "Paul responde con empatía.",
        next: "conclusion_bien"
    },

    conclusion_mal: {
        video: "/videos/conclusion.mp4",
        text: "Conclusion."
    },

    conclusion: {
        video: "/videos/conclusion.mp4",
        text: "Video de conclusión."
    }
};