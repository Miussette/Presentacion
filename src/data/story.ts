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
    intro: {
        video: "/videos/intro.mp4",
        text: "",
        options: [
            { text: "Ver escenario 1 ", next: "mal" },
            { text: "Ver escenario 2 ", next: "bien" }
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
        video: "/videos/final_mal.mp4",
        text: "❌ Cliente insatisfecho."
    },

    conclusion_bien: {
        video: "/videos/final_bien.mp4",
        text: "✅ Cliente satisfecho."
    }
};