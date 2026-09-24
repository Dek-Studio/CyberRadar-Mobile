import { Settings } from "../interfaces.ts";

interface SettingsViewProps {
    settings: Settings;
    toggleShowMenuNames: () => void;
    toggleHighContrastMode: () => void;
}
export function SettingsView({ settings, toggleShowMenuNames, toggleHighContrastMode }: SettingsViewProps) {
    return (
        <>
        <h1>Ustawienia</h1>
        <section>
            <h2>Wygląd</h2>
            <ToggleSetting setting_name="Nazwy przycisków" setting_description="Opcja ta przełącza wyświetlanie podpisów przycisków menu na dole ekranu." setting_value={settings.ShowMenuNames} on_toggle={toggleShowMenuNames} />
            <ToggleSetting setting_name="Wysoki kontrast" setting_description="Opcja ta przełącza wyświetlanie aplikacji w trybie wysokiego kontrastu." setting_value={settings.HighContrastMode} on_toggle={toggleHighContrastMode} />
        </section>
        </>
    );
}

// =====================================================================

interface toggleSettingProps {
    setting_name: string;
    setting_description: string;
    setting_value: boolean;
    on_toggle: () => void;
}
function ToggleSetting({ setting_name, setting_description, setting_value, on_toggle }: toggleSettingProps) {
    return (
        <div>
            <ToggleSwitch enabled={setting_value} on_toggle={on_toggle} />
            <div>
                <h3>{setting_name}</h3>
                <p>{setting_description}</p>
            </div>
        </div>
    );
}

interface toggleSwitchProps {
    enabled: boolean;
    on_toggle: () => void;
}
function ToggleSwitch({ enabled, on_toggle }: toggleSwitchProps) {

    const s_temp = {
        backgroundColor: enabled ? '#00ff00' : '#ff0000',
    }

    return (
        <button style={s_temp} onClick={on_toggle}>
            TOGGLE
        </button>
    );
}