import { AdvisoryData, Settings } from "../interfaces.ts";
import { formatDateTime } from "../utils/format_date.ts";

export function Advisory( { settings, advisory, openAdvisory }: { settings: Settings, advisory: AdvisoryData, openAdvisory: (advisory_slug: string) => void } ) {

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

    const s_date = {
        fontSize: '0.9rem',
        fontWeight: '400',
        color: settings.HighContrastMode ? 'var(--high-contrast-text-color)' : 'var(--accent-color)',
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
        openAdvisory(advisory.slug);
    }

    return (
        <>
        <div style={s_container} onClick={handleClick}>
            <p style={s_date}> {formatDateTime(advisory.publication_date)} </p>
            <h2 style={s_title}> {advisory.title} </h2>
            <p style={s_lead}> {advisory.lead} </p>
        </div>
        </>
    );
}