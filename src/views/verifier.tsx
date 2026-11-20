import { useState } from "react";
import FooterFiller from "../components/fillers";
import { Settings } from "../interfaces";


enum VerifierMode {
    Url,
    Telephone,
    Message,
}

export function VerifierView( { settings }: { settings: Settings } ) {

    const [mode, setMode] = useState<VerifierMode>(VerifierMode.Url);

    function setModeUrl() { setMode(VerifierMode.Url) }
    function setModeMessage() { setMode(VerifierMode.Message) }
    function setModeTelephone() { setMode(VerifierMode.Telephone) }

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

    return (
            <>
            <div style={s_fade}>
                <h1 style={s_header_1}>Sprawdź</h1>
                <p style={s_subtitle}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus iste deserunt perferendis pariatur ea, molestiae amet officia illo, fuga nemo eaque laborum voluptatem repudiandae natus?</p>
                
    
                <ModeSelector setMsg={setModeMessage} setPhone={setModeTelephone} setUrl={setModeUrl} mode={mode} settings={settings} />
    
                <VerifierInputBox mode={mode} settings={settings} />

                <FooterFiller />
            </div>
            </>
        );
}

function ModeSelector({ setUrl, setPhone, setMsg, mode, settings }: {setUrl: () => void, setPhone: () => void, setMsg: () => void, mode: VerifierMode, settings: Settings } ) {

    const s_center = {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
    } as React.CSSProperties

    const s_container = {
        // background
        background: settings.HighContrastMode ? 'var(--high-contrast-accent-color)' : 'transparent',
        backdropFilter: settings.HighContrastMode ? '' : 'blur(1.5rem)',
        backgroundColor: settings.HighContrastMode ? 'var(--high-contrast-background-color)' : 'color-mix(in srgb, var(--text-color) 3%, transparent)',
        boxShadow: settings.HighContrastMode ? '0 0 0 2px var(--high-contrast-text-color)' : 'inset 0 0 12px .5px color-mix(in srgb, var(--text-color) 80%, transparent)',
        
        // layout
        padding: '7.5px',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '3px',
        borderRadius: '25px',
        width: 'fit-content',
        justifyContent: 'center',
        maxWidth: '110%',
    } as React.CSSProperties

    const s_button = {
        backgroundColor: 'transparent',
        borderRadius: '4000000px',
        border: settings.HighContrastMode ? 'var(--high-contrast-text-color) 2px solid': 'none',
        padding: '6px 10px',
        color: settings.HighContrastMode ? 'var(--high-contrast-text-color)' : 'var(--text-color-bright)',
        fontWeight: 600,
    } as React.CSSProperties

    const s_button_active = {
        // Background
        background: settings.HighContrastMode ? 'var(--high-contrast-accent-color)' : 'transparent',
        backdropFilter: settings.HighContrastMode ? '' : 'blur(1.5rem)',
        backgroundColor: settings.HighContrastMode ? 'var(--high-contrast-accent-color)' : 'color-mix(in srgb, var(--accent-color) 35%, transparent)',
        boxShadow: settings.HighContrastMode ? '0 0 0 2px var(--high-contrast-text-color)' : 'inset 0 0 12px .5px color-mix(in srgb, var(--accent-color) 95%, transparent)',
        
        border: 'none',
        color: settings.HighContrastMode ? 'var(--high-contrast-text-color)' : 'var(--text-color-bright)',

        borderRadius: '4000000px',
        padding: '6px 10px',
        fontWeight: 600,
    } as React.CSSProperties

    return (
        <>
        <div style={s_center}>
            <div style={s_container}>
                <button style={mode === VerifierMode.Url ? s_button_active : s_button} onClick={setUrl}>LINK</button>
                <button style={mode === VerifierMode.Telephone ? s_button_active : s_button} onClick={setPhone}>NUMER</button>
                <button style={mode === VerifierMode.Message ? s_button_active : s_button} onClick={setMsg}>WIADOMOŚĆ</button>
            </div>
        </div>
        </>
    );

}

function VerifierInputBox({ mode, settings }: {mode: VerifierMode, settings: Settings}) {
    const s_center = {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
    } as React.CSSProperties

    const s_container = {
        margin: '1.5rem',
        minWidth: '85%',
        maxWidth: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: '5px',
        position: 'relative',
    } as React.CSSProperties

    const s_small_input = {
        // background
        background: settings.HighContrastMode ? 'var(--high-contrast-accent-color)' : 'transparent',
        backdropFilter: settings.HighContrastMode ? '' : 'blur(1.5rem)',
        backgroundColor: settings.HighContrastMode ? 'var(--high-contrast-background-color)' : 'color-mix(in srgb, var(--text-color) 3%, transparent)',
        boxShadow: settings.HighContrastMode ? '0 0 0 2px var(--high-contrast-text-color)' : 'inset 0 0 12px .5px color-mix(in srgb, var(--text-color) 80%, transparent)',
        border: 'none',
        borderRadius: '.5rem',

        color: 'var(--text-color-bright)',

        padding: '10px',

        width: '100%',
        fontSize: '1rem',
    } as React.CSSProperties

    const s_large_input = {
        // background
        background: settings.HighContrastMode ? 'var(--high-contrast-accent-color)' : 'transparent',
        backdropFilter: settings.HighContrastMode ? '' : 'blur(1.5rem)',
        backgroundColor: settings.HighContrastMode ? 'var(--high-contrast-background-color)' : 'color-mix(in srgb, var(--text-color) 3%, transparent)',
        boxShadow: settings.HighContrastMode ? '0 0 0 2px var(--high-contrast-text-color)' : 'inset 0 0 12px .5px color-mix(in srgb, var(--text-color) 80%, transparent)',
        borderRadius: '.5rem',

        color: 'var(--text-color-bright)',


        width: '100%',
        flexGrow: 1,
        fontSize: '1rem',
        padding: '10px',

        resize: 'vertical',

        minHeight: '7rem',
    } as React.CSSProperties

    const s_button = {
        background: settings.HighContrastMode ? 'var(--high-contrast-accent-color)' : 'transparent',
        backdropFilter: settings.HighContrastMode ? '' : 'blur(1.5rem)',
        backgroundColor: settings.HighContrastMode ? 'var(--high-contrast-accent-color)' : 'color-mix(in srgb, var(--accent-color) 35%, transparent)',
        boxShadow: settings.HighContrastMode ? '0 0 0 2px var(--high-contrast-text-color)' : 'inset 0 0 12px .5px color-mix(in srgb, var(--accent-color) 95%, transparent)',
        border: 'none',
        borderRadius: '.5rem',

        width: '100%',
        flexGrow: 1,
        color: 'var(--text-color-bright)',
        fontSize: '1rem',
        fontWeight: 700,

        padding: '10px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
    } as React.CSSProperties

    const s_unavailable = {
        position: 'absolute',
        inset: '-10px',
        zIndex: 30,

        background: settings.HighContrastMode ? 'var(--high-contrast-accent-color)' : 'transparent',
        backdropFilter: settings.HighContrastMode ? '' : 'blur(5rem)',
        backgroundColor: settings.HighContrastMode ? 'var(--high-contrast-accent-color)' : 'color-mix(in srgb, var(--red-color) 40%, color-mix(in srgb, var(--alternative-background-color) 75%, transparent))',
        boxShadow: settings.HighContrastMode ? '0 0 0 2px var(--high-contrast-text-color)' : 'inset 0 0 12px .5px color-mix(in srgb, var(--red-color) 100%, transparent)',
        border: 'none',
        borderRadius: '.5rem',

        textAlign: 'center',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',

        fontWeight: 900,
        color: 'var(--red-color)',
        fontSize: '1.25rem',
        padding: '20px',
    } as React.CSSProperties

    const PLACEHOLDERS: Record<VerifierMode, string> = {
        [VerifierMode.Url]: "https://example.org/",
        [VerifierMode.Message]: "Wklej lub wpisz treść wiadomości...",
        [VerifierMode.Telephone]: "123 456 789",
    };


    return (
        <>
        <div style={s_center}>
            <div style={s_container}>
                {
                    mode === VerifierMode.Message ?
                    <textarea style={s_large_input} placeholder={PLACEHOLDERS[mode] ?? "Wklej lub wpisz treść wiadomości..."} />
                    :
                    <input style={s_small_input} type="text" placeholder={PLACEHOLDERS[mode] ?? "Wprowadź tekst..."} />
                }
                <button style={s_button}>SPRAWDŹ</button>

                {mode === VerifierMode.Telephone ? <div style={s_unavailable}>Funkcja tymczasowo niedostępna.</div> : ''}
            </div>
        </div>
        </>
    );
}