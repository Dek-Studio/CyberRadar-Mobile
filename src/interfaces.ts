export interface Settings {
    ShowMenuNames: boolean;
    HighContrastMode: boolean;
    LargeFontMode: boolean;
}
export interface AdvisoryData {
    title: string,
    slug: string,
    lead: string,
    description: string,
    publication_date: string,
}

export interface TutorialData {
    title: string,
    slug: string,
    description: string,
    difficulty: number,
    content: string,
}