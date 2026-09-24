import RefreshSVG from "../assets/refresh.svg?raw";
import { Settings } from "../interfaces.ts";

function RefreshIcon( { className}: { className?: string } ) {
    let svg: { __html: string | TrustedHTML };
    svg = { __html: RefreshSVG };

    const s_figure = {
        aspectRatio: '1',
        padding: '0',
        margin: '0',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
    } as React.CSSProperties


    return (
        <>
        <figure className={className} style={s_figure} dangerouslySetInnerHTML={svg} />
        </>
    );
}

export function RefreshButton({ onClick, settings, top, left, bottom, right }: { onClick: () => void, settings: Settings, top?: string, left?: string, bottom?: string, right?: string }) {

    const s_button = {
        position: 'fixed',
        top: top ? top : undefined,
        left: left ? left : undefined,
        bottom: bottom ? `calc(${bottom} + 75px + env(safe-area-inset-bottom, 30px))` : undefined,
        right: right ? right : undefined,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '0.5rem',
        zIndex: 1000,
        boxSizing: 'border-box',
        aspectRatio: '1',
        
        border: 'none',
        borderRadius: '10000px',
        background: settings.HighContrastMode ? 'var(--high-contrast-accent-color)' : 'var(--purple-gradient)',
        color: settings.HighContrastMode ? 'var(--high-contrast-background-color)' : 'var(--background-color)',
    } as React.CSSProperties

    return (
        <>
        <button style={s_button} onClick={onClick}>
            <RefreshIcon />
        </button>
        </>
    );
}