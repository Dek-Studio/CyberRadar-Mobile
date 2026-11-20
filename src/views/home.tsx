import { AdvisoryData } from "../interfaces.ts";
import { Advisory } from "../components/advisory.tsx";
import { Settings } from "../interfaces.ts";
import { RefreshButton } from "../components/refresh_button.tsx";
import { View } from "../enums.ts";
import FooterFiller from "../components/fillers.tsx";

export function HomeView( { settings, advisories, update_advisories, setView, openAdvisory }: { settings: Settings, advisories: AdvisoryData[], update_advisories: () => Promise<void>, setView: (view: View) => void, openAdvisory: (advisory_slug: string) => void } ) {
    const s_header_1_container = {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
    } as React.CSSProperties
    const s_header_1 = {
        fontSize: '3.25rem',
        fontWeight: '900',
        background: settings.HighContrastMode ? 'var(--high-contrast-accent-color)' : 'var(--purple-gradient)',
        display: 'inline-block',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        margin: '1rem',
        textAlign: 'center',
        width: '100%',
        whiteSpace: 'normal',
        overflowWrap: 'break-word',  
        wordBreak: 'break-word',     
        hyphens: 'auto',
    } as React.CSSProperties
    const s_subtitle = {
        fontSize: '1.25rem',
        textAlign: 'center',
        fontWeight: '400',
        color: settings.HighContrastMode ? 'var(--high-contrast-text-color)' : 'var(--text-color)',
        margin: '0 0 1rem 0',
    } as React.CSSProperties

    const s_fade = {
        width: '100%',
        height: '100%',
        overflowY: 'auto',
        padding: '1.5rem',
        WebkitMaskImage: settings.HighContrastMode ? 'linear-gradient(180deg,rgba(0, 0, 0, 1) 95%, rgba(0, 0, 0, 0) 98%)' : 'linear-gradient(180deg, black 80%, transparent 98%)',
        maskImage: settings.HighContrastMode ? 'linear-gradient(180deg,rgba(0, 0, 0, 1) 95%, rgba(0, 0, 0, 0) 98%)' : 'linear-gradient(to bottom, black 80%, transparent 98%)',
    } as React.CSSProperties

    const s_header_2 = {
        fontSize: '1.5rem',
        fontWeight: '600',
        color: settings.HighContrastMode ? 'var(--high-contrast-text-color)' : 'var(--text-color-bright)',
        margin: '1rem 0 0.25rem 0',
    } as React.CSSProperties

    const s_more_button = {
        fontSize: '1rem',
        fontWeight: '400',
        color: settings.HighContrastMode ? 'var(--high-contrast-accent-color)' : 'var(--accent-color)',
        backgroundColor: 'transparent',
        border: 'none',
        cursor: 'pointer',
        margin: '0 0 .5rem 0',
        padding: '0',
        textDecoration: 'underline dotted',
    }

    async function handleRefresh() {
        update_advisories();
    }

    function setViewAdvisories() {
        setView(View.Advisories);
    }

    return (
        <>
        <div style={s_fade}>
            <div style={s_header_1_container}>
                <h1 style={s_header_1}>CyberRadar</h1>
                <p style={s_subtitle}>Twoja tarcza w walce z oszustwami internetowymi.</p>
            </div>

            <h2 style={s_header_2}>Najnowsze zagrożenia:</h2>
            <button style={s_more_button} onClick={setViewAdvisories}>Więcej...</button>
            {
                advisories.slice(0, 3).map((advisory, index) => (
                    <Advisory openAdvisory={openAdvisory} key={index} settings={settings} advisory={advisory} />
                ))
            }

            <FooterFiller />
        </div>

        <RefreshButton onClick={handleRefresh} settings={settings} bottom="2rem" right="1.25rem" />
        </>
    );
}