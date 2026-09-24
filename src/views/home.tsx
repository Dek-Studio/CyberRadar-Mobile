import { AdvisoryData } from "../interfaces.ts";
import { Advisory } from "../elements/advisory.tsx";
import { Settings } from "../interfaces.ts";
import { RefreshButton } from "../elements/refresh_button.tsx";

export function HomeView( { settings, advisories, update_advisories }: { settings: Settings, advisories: AdvisoryData[], update_advisories: () => Promise<void> } ) {
    const s_header_1 = {
        fontWeight: '900',
        background: settings.HighContrastMode ? 'var(--high-contrast-accent-color)' : 'var(--purple-gradient)',
        display: 'inline-block',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
    }

    async function handleRefresh() {
        update_advisories();
    }

    return (
        <>
        <div>
            <h1 style={s_header_1}>CyberRadar</h1>
        </div>
        <p>Twoja tarcza w walce z oszustwami internetowymi.</p>

        {
            advisories.slice(0, 3).map((advisory, index) => (
                <Advisory key={index} advisory={advisory} />
            ))
        }

        <RefreshButton onClick={handleRefresh} settings={settings} bottom="1rem" right="1rem" />
        </>
    );
}