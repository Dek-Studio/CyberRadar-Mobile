import { Settings } from "../interfaces";

export function ToggleSwitch({ settings, is_on, on_toggle }: { settings: Settings, is_on: boolean, on_toggle: () => void }) {
    const switch_height = 1.5; // in rem

    const s_switch_on = {
        display: 'flex',
        position: 'relative',
        aspectRatio: '2',
        height: `${switch_height}rem`,
        borderRadius: '10000px',
        background: settings.HighContrastMode ? 'var(--high-contrast-accent-color)' : 'transparent',

        backdropFilter: settings.HighContrastMode ? '' : 'blur(1.5rem)',
        backgroundColor: settings.HighContrastMode ? 'var(--high-contrast-accent-color)' : 'color-mix(in srgb, var(--accent-color) 15%, transparent)',
        border: 'none',
        boxShadow: settings.HighContrastMode ? '0 0 0 2px var(--high-contrast-text-color)' : 'inset 0 0 12px .5px color-mix(in srgb, var(--accent-color) 95%, transparent)',
        padding: '0.35rem',
    } as React.CSSProperties

    const s_switch_off = {
        display: 'flex',
        position: 'relative',
        aspectRatio: '2',
        height: `${switch_height}rem`,
        borderRadius: '10000px',
        background: settings.HighContrastMode ? 'var(--high-contrast-accent-color)' : 'transparent',

        backdropFilter: settings.HighContrastMode ? '' : 'blur(1.5rem)',
        backgroundColor: settings.HighContrastMode ? 'var(--high-contrast-background-color)' : 'color-mix(in srgb, var(--text-color) 3%, transparent)',
        border: 'none',
        boxShadow: settings.HighContrastMode ? '0 0 0 2px var(--high-contrast-text-color)' : 'inset 0 0 12px .5px color-mix(in srgb, var(--text-color) 80%, transparent)',
        padding: '0.35rem',
    } as React.CSSProperties

    const s_switch_knob = {
        aspectRatio: '1',
        borderRadius: '10000px',
        height: '100%',
        backgroundColor: settings.HighContrastMode ? 'var(--high-contrast-text-color)' : 'color-mix(in srgb, var(--accent-color) 60%, transparent)',

        boxShadow: settings.HighContrastMode ? '' : 'inset 0 0 12px .5px color-mix(in srgb, var(--accent-color) 70%, transparent)',
    } as React.CSSProperties

    const s_filler = {
        flexGrow: '1',
    } as React.CSSProperties

    if (is_on) {
        return (
            <>
            <button onClick={on_toggle} style={s_switch_on}>
                <div style={s_filler} />
                <div style={s_switch_knob} />
            </button>
            </>
        );
    }
    else {
        return (
            <>
            <button onClick={on_toggle} style={s_switch_off}>
                <div style={s_switch_knob} />
                <div style={s_filler} />
            </button>
            </>
        );
    }
}