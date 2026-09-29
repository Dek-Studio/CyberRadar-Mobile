import { AdvisoryData, Settings } from "../interfaces.ts";
import { Advisory } from "../components/advisory.tsx";
import FooterFiller from "../components/fillers.tsx";
import { RefreshButton } from "../components/refresh_button.tsx";

export function AdvisoriesView( { advisories, settings, openAdvisory, update_advisories }: { update_advisories: () => Promise<void>, advisories: AdvisoryData[], settings: Settings, openAdvisory: (advisory_slug: string) => void } ) {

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

    function handleRefresh(): void {
        update_advisories();
    }

    return (
        <>
        <div style={s_fade}>
            <h1 style={s_header_1}>Zagrożenia</h1>
            <p style={s_subtitle}>Zestawienie aktualnych zagrożeń oraz incydentów bezpieczeństwa w sieci, na które warto zwrócić szczególną uwagę podczas codziennego korzystania z internetu.</p>
            

            {
                advisories.map((advisory, index) => (
                    <Advisory key={index} settings={settings} advisory={advisory} openAdvisory={openAdvisory} />
                ))
            }

            <FooterFiller />
        </div>

        <RefreshButton onClick={handleRefresh} settings={settings} bottom="2rem" right="1.25rem" />
        </>
    );
}
