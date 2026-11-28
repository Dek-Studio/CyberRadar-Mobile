import FooterFiller from "../components/fillers";
import { Settings, TutorialData } from "../interfaces";
import BackSVG from "../assets/back.svg?raw";
import { marked } from 'marked';

export function TutorialView({ settings, tutorial_data, go_back }: { settings: Settings, tutorial_data: TutorialData | null, go_back: () => void }) {
    const s_fade = {
        width: '100%',
        height: '100%',
        overflowY: 'auto',
        padding: '1.5rem',
        WebkitMaskImage: settings.HighContrastMode ? 'linear-gradient(180deg,rgba(0, 0, 0, 1) 95%, rgba(0, 0, 0, 0) 98%)' : 'linear-gradient(180deg, black 80%, transparent 98%)',
        maskImage: settings.HighContrastMode ? 'linear-gradient(180deg,rgba(0, 0, 0, 1) 95%, rgba(0, 0, 0, 0) 98%)' : 'linear-gradient(to bottom, black 80%, transparent 98%)',
    } as React.CSSProperties

    const s_back_button = {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'transparent',
        border: 'none',
        color: settings.HighContrastMode ? 'var(--high-contrast-accent-color)' : 'var(--accent-color)',
        fontSize: '1.25rem',
        fontWeight: '550',
        padding: '0.25rem 0.5rem',
        gap: '0.5rem',
    } as React.CSSProperties

    if (!tutorial_data) {
        return (
            <>
            <button onClick={go_back}>BACK</button>
            <h1>Nie znaleziono poradnika.</h1>
            <p>Spróboj otworzyć ten poradnik ponownie.</p>
            </>
        );
    }
    else {
        return (
            <>
            <div style={s_fade}>
                <button onClick={go_back} style={s_back_button}> <BackIcon /> WRÓĆ </button>
                {renderTutorialContent(settings, tutorial_data.content)}

                <FooterFiller />
            </div>
            </>
        );
    }
}

function BackIcon() {
    const s_figure = {
            aspectRatio: '1',
            padding: '0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0',
            height: '1.5rem',
            marginLeft: '-0.5rem',
        } as React.CSSProperties
    
    return (
        <figure style={s_figure} dangerouslySetInnerHTML={{ __html: BackSVG }} />
    );
}

function renderTutorialContent(settings: Settings, content: string) {
    // @ts-expect-error -- This just works, don't mind the error
    let cleaned_content = content.replaceAll("⭐",
        settings.HighContrastMode ?
        `<svg style="margin: 0; padding: 0; margin-top: -1rem; transform: translateY(0.3rem); color: var(--high-contrast-accent-color);" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="var(--high-contrast-accent-color)"><path d="M5.83,21l1.63-7.03L2,9.25L9.2,8.63L12,2l2.8,6.63L22,9.25l-5.45,4.72L18.18,21L12,17.27L5.83,21Z"/></svg>`
        : `<svg style="margin: 0; padding: 0; margin-top: -1rem; transform: translateY(0.3rem); color: var(--yellow-color);" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="currentColor"><path d="M5.83,21l1.63-7.03L2,9.25L9.2,8.63L12,2l2.8,6.63L22,9.25l-5.45,4.72L18.18,21L12,17.27L5.83,21Z"/></svg>`
    );
    cleaned_content = cleaned_content.replaceAll(" ◦",
        settings.HighContrastMode ?
        `<svg style="margin: 0; padding: 0; margin-top: -1rem; transform: translateY(0.3rem); color: var(--hight-contrast-text-color);" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="currentColor"><path d="M8.85,16.83L12,14.93l3.15,1.93l-0.82-3.6l2.78-2.4l-3.65-0.33L12,7.13L10.55,10.5L6.9,10.83l2.78,2.43L8.85,16.83ZM5.83,21l1.63-7.03L2,9.25L9.2,8.63L12,2l2.8,6.63L22,9.25l-5.45,4.72L18.18,21L12,17.27L5.83,21ZM12,12.25Z"/></svg>`
        : `<svg style="margin: 0; padding: 0; margin-top: -1rem; transform: translateY(0.3rem); color: var(--text-color);" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="currentColor"><path d="M8.85,16.83L12,14.93l3.15,1.93l-0.82-3.6l2.78-2.4l-3.65-0.33L12,7.13L10.55,10.5L6.9,10.83l2.78,2.43L8.85,16.83ZM5.83,21l1.63-7.03L2,9.25L9.2,8.63L12,2l2.8,6.63L22,9.25l-5.45,4.72L18.18,21L12,17.27L5.83,21ZM12,12.25Z"/></svg>`
    );
    const parsed_content = marked.parse(cleaned_content);

    return (
        <section className={settings.HighContrastMode ? 'high-contrast-markdown-container' : 'markdown-container'} dangerouslySetInnerHTML={{ __html: parsed_content }} />
    );
}