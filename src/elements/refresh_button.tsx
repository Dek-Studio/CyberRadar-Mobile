import RefreshSVG from "../assets/refresh.svg?raw";

function RefreshIcon( { className}: { className?: string } ) {
    let svg: { __html: string | TrustedHTML };
    svg = { __html: RefreshSVG };

    const s_figure = {
        // aspectRatio: '1',
        margin: '0',
    } as React.CSSProperties


    return (
        <>
        <figure className={className} style={s_figure} dangerouslySetInnerHTML={svg} />
        </>
    );
}

export function RefreshButton({ onClick, top, left, bottom, right }: { onClick: () => void, top?: string, left?: string, bottom?: string, right?: string }) {
    const s_button = {
        backgroundColor: 'red',
        aspectRatio: '1',
        color: 'yellow',
        position: 'fixed',
        top: top ? top : undefined,
        left: left ? left : undefined,
        bottom: bottom ? `calc(${bottom} + 75px + env(safe-area-inset-bottom, 30px))` : undefined,
        right: right ? right : undefined,
    } as React.CSSProperties

    return (
        <>
        <button style={s_button} onClick={onClick}>
            <RefreshIcon />
        </button>
        </>
    );
}