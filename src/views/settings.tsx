import { ToggleSwitch } from "../components/toggle_switch.tsx";
import { Settings } from "../interfaces.ts";

interface SettingsViewProps {
    settings: Settings;
    toggleShowMenuNames: () => void;
    toggleHighContrastMode: () => void;
    toggleLargeFontMode: () => void;
}
export function SettingsView({ settings, toggleShowMenuNames, toggleHighContrastMode, toggleLargeFontMode }: SettingsViewProps) {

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
            <h1>Ustawienia</h1>
            <section>
                <h2>Wygląd</h2>
                <ToggleSetting settings={settings}
                    setting_name="Nazwy przycisków"
                    setting_description="Opcja ta przełącza wyświetlanie podpisów przycisków menu na dole ekranu. Włącz ją, jeśli wolisz widzieć etykiety tekstowe obok ikon, aby łatwiej rozpoznać poszczególne sekcje aplikacji."
                    setting_value={settings.ShowMenuNames}
                    on_toggle={toggleShowMenuNames}
                />
                <ToggleSetting settings={settings}
                    setting_name="Wysoki kontrast"
                    setting_description="Opcja ta przełącza wyświetlanie aplikacji w trybie wysokiego kontrastu. Włącz ją jeśli masz problemy z odczytaniem tekstu lub rozróżnieniem kolorów."
                    setting_value={settings.HighContrastMode}
                    on_toggle={toggleHighContrastMode}
                />
                <ToggleSetting settings={settings}
                    setting_name="Większa czcionka"
                    setting_description="Opcja ta powiększa tekst w całej aplikacji, aby ułatwić czytanie osobom preferującym większe czcionki."
                    setting_value={settings.LargeFontMode}
                    on_toggle={toggleLargeFontMode}
                />
            </section>
        </div>
        </>
    );
}

// =====================================================================

interface toggleSettingProps {
    setting_name: string;
    setting_description: string;
    setting_value: boolean;
    settings: Settings;
    on_toggle: () => void;
}
function ToggleSetting({ settings, setting_name, setting_description, setting_value, on_toggle }: toggleSettingProps) {
    const s_setting_container = {
        margin: '0 0 2.25rem 0',
    } as React.CSSProperties
    
    const s_name_container = {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: '1rem',
        color: settings.HighContrastMode ? 'var(--high-contrast-text-color)' : 'var(--text-color-bright)',
        fontSize: '1.25rem',
        margin: '0 0 0.75rem 0',
    } as React.CSSProperties
    
    const s_description = {
        color: settings.HighContrastMode ? 'var(--high-contrast-text-color)' : 'var(--text-color)',
        fontSize: '1.05rem',
        textAlign: 'justify',
        hyphens: 'auto',
        WebkitHyphens: 'auto',
        MozHyphens: 'auto',
        msHyphens: 'auto',
        textJustify: 'inter-word',
        margin: '0',
    } as React.CSSProperties

    return (
        <div style={s_setting_container}>
            <div style={s_name_container}>
                <ToggleSwitch is_on={setting_value} on_toggle={on_toggle} settings={settings} />
                <h3 style={{ margin: 0, padding: 0 }}>{setting_name}</h3>
            </div>
            <p style={s_description}>{setting_description}</p>
        </div>
    );
}