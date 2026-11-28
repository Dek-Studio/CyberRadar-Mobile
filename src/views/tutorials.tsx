import { invoke } from "@tauri-apps/api/core";
import FooterFiller from "../components/fillers";
import { RefreshButton } from "../components/refresh_button";
import { Settings, TutorialData } from "../interfaces";
import { Tutorial } from "../components/tutorial";

export function TutorialsView( { settings, tutorials, openTutorial }: { settings: Settings, tutorials: TutorialData[], openTutorial: (tutorial_slug: string) => void } ) {

    const s_header_1 = {
        fontSize: '2.5rem',
        fontWeight: '900',
        background: settings.HighContrastMode ? 'var(--high-contrast-accent-color)' : 'var(--purple-gradient)',
        display: 'inline-block',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        margin: '1rem 0',
    } as React.CSSProperties

    const s_subtitle = {
        fontSize: '1rem',
        fontWeight: '400',
        color: settings.HighContrastMode ? 'var(--high-contrast-text-color)' : 'var(--text-color)',
        margin: '0 0 2rem 0',
    } as React.CSSProperties

    const s_fade = {
        width: '100%',
        height: '100%',
        overflowY: 'auto',
        padding: '1.5rem',
        WebkitMaskImage: settings.HighContrastMode ? 'linear-gradient(180deg,rgba(0, 0, 0, 1) 95%, rgba(0, 0, 0, 0) 98%)' : 'linear-gradient(180deg, black 80%, transparent 98%)',
        maskImage: settings.HighContrastMode ? 'linear-gradient(180deg,rgba(0, 0, 0, 1) 95%, rgba(0, 0, 0, 0) 98%)' : 'linear-gradient(to bottom, black 80%, transparent 98%)',
    } as React.CSSProperties

    function handleRefresh() {
        alert("Tutaj będzie funkcja odświeżania samouczków.");
        invoke('update_tutorials');
    }

    return (
        <>
        <div style={s_fade}>
            <h1 style={s_header_1}>Poradniki</h1>
            <p style={s_subtitle}>Praktyczne poradniki i instrukcje krok po kroku, które pomogą Ci skutecznie zabezpieczyć urządzenia oraz bezpiecznie poruszać się w cyfrowym świecie.</p>
            
            {
                tutorials.map((tutorial, index)=> (
                    <Tutorial key={index} settings={settings} tutorial={tutorial} openTutorial={openTutorial} />
                ))
            }

            <FooterFiller />
        </div>

        <RefreshButton onClick={handleRefresh} settings={settings} bottom="2rem" right="1.25rem" />
        </>
    );
}