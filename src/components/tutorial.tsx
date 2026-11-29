import { ReactNode } from "react";
import { Settings, TutorialData } from "../interfaces";

export function Tutorial({settings, tutorial, openTutorial}: {settings: Settings, tutorial: TutorialData, openTutorial: (tutorial_slug: string) => void}) {
    const s_container = {
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        
        backdropFilter: settings.HighContrastMode ? '' : 'blur(1.5rem)',
        backgroundColor: settings.HighContrastMode ? '' : 'color-mix(in srgb, var(--text-color) 3%, transparent)',
        // border: '1.5px solid',
        borderRadius: '.5rem',
        boxShadow: settings.HighContrastMode ? '0 0 0 2px var(--high-contrast-text-color)' : 'inset 0 0 12px .5px color-mix(in srgb, var(--text-color) 33%, transparent)',

        padding: '1rem',
        margin: '1rem 0 2rem 0',
    } as React.CSSProperties

    const difficultyColors = {
        1: 'var(--green-color)',
        2: 'var(--yellow-color)',
        3: 'var(--red-color)',
    };

    const currentDiffColor = difficultyColors[tutorial.difficulty as keyof typeof difficultyColors] || 'var(--accent-color)';

    const s_difficulty = {
        fontSize: '0.9rem',
        fontWeight: '750',
        borderColor: settings.HighContrastMode ?
        'transparent'
        : currentDiffColor,
        backgroundColor: settings.HighContrastMode ?
            'var(--high-contrast-accent-color)'
            : `color-mix(in srgb, ${currentDiffColor} 50%, transparent)`,
        color: settings.HighContrastMode ?
            'var(--high-contrast-background-color)'
            : 'var(--background-color)',
        margin: '0 0 0.15rem 0',
    } as React.CSSProperties

    const s_title = {
        fontSize: '1.25rem',
        fontWeight: '500',
        color: settings.HighContrastMode ? 'var(--high-contrast-text-color)' : 'var(--text-color-bright)',
        margin: '0 0 0.75rem 0',
    } as React.CSSProperties

    const s_lead = {
        fontSize: '1rem',
        fontWeight: '400',
        color: settings.HighContrastMode ? 'var(--high-contrast-text-color)' : 'var(--text-color)',
        margin: '0 0 0.25rem 0',
    } as React.CSSProperties

    function handleClick() {
        openTutorial(tutorial.slug);
    }
    
    return (
        <>
        <div style={s_container} onClick={handleClick}>
            <p className="tutorial-difficulty-pill" style={s_difficulty}>{renderDifficulty(tutorial.difficulty)}</p>
            <h2 style={s_title}> {tutorial.title} </h2>
            <p style={s_lead}> {tutorial.description} </p>
        </div>
        </>
    );
}

function renderDifficulty(difficulty: number): ReactNode {
    const s_svg = {
        transform: 'translateY(-0.5px) scale(.7)',
        margin: 0,
        padding: 0,
    } as React.CSSProperties;

    switch (difficulty) {
        case 1:
            return <><span><svg style={s_svg} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="currentColor"><path d="M5,20V14H8v6H5Z"/></svg> Łatwy</span></>; 
        case 2:
            return <><span><svg style={s_svg} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="currentColor"><path d="M5,20V14H8v6H5Zm6,0V9h3V20H11Z"/></svg> Średni</span></>;
        case 3:
            return <><span><svg style={s_svg} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="currentColor"><path d="M5,20V14H8v6H5Zm6,0V9h3V20H11Zm6,0V4h3V20H17Z"/></svg> Trudny</span></>;
        default:
            return null;
    }
}