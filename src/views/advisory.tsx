import FooterFiller from "../components/fillers";
import { AdvisoryData, Settings } from "../interfaces";
import { formatDateTime } from "../utils/format_date";
import BackSVG from "../assets/back.svg?raw";

export function AdvisoryView({ settings, advisory_data, go_back }: { settings: Settings, advisory_data: AdvisoryData | null, go_back: () => void }) {

    // advisory_data = null;

    const s_title = {
        color: settings.HighContrastMode ? 'var(--high-contrast-text-color)' : 'var(--text-color-bright)',
        fontWeight: '600',
        fontSize: '1.4rem',
    } as React.CSSProperties

    const s_description = {
        color: settings.HighContrastMode ? 'var(--high-contrast-text-color)' : 'var(--text-color)',
        fontWeight: '400',
        fontSize: '1.1rem',

        textAlign: 'justify',
        hyphens: 'auto',
        WebkitHyphens: 'auto',
        MozHyphens: 'auto',
        msHyphens: 'auto',
        textJustify: 'inter-word',
    } as React.CSSProperties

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

    if (!advisory_data) {
        return (
            <>
            <button onClick={go_back}>BACK</button>
            <h1>Nie znaleziono alertu.</h1>
            <p>Spróboj otworzyć to ostrzeżenie ponownie.</p>
            </>
        );
    }
    else {
        return (
            <>
            <div style={s_fade}>
                <button onClick={go_back} style={s_back_button}> <BackIcon /> WRÓĆ </button>
                <h1 style={s_title}>{advisory_data.title}</h1>
                <p style={s_description} dangerouslySetInnerHTML={{ __html: advisory_data.description }}/>
                <p> <b>Opublikowano:</b> {formatDateTime(advisory_data.publication_date)} </p>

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