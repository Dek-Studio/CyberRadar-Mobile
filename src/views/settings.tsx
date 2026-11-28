import FooterFiller from "../components/fillers.tsx";
import { ToggleSwitch } from "../components/toggle_switch.tsx";
import { Settings } from "../interfaces.ts";
import packageInfo from "../../package.json";

import { openUrl } from "@tauri-apps/plugin-opener";
import { marked } from "marked";

import GitHubSVG from "../assets/github_logo.svg?raw";
import WebsiteSVG from "../assets/website.svg?raw";
import CertSVG from "../assets/cert_logo.svg?raw";
import StyleSVG from "../assets/style.svg?raw";
import BugReportSVG from "../assets/bug_report.svg?raw";
import surveySVG from "../assets/survey.svg?raw";
import buyMeACoffeeSVG from "../assets/buymeacoffee.svg?raw";
import gavelSvg from "../assets/gavel.svg?raw";
import policySvg from "../assets/policy.svg?raw";

import AboutText1 from "../assets/about_text_segments/1.md?raw";
import AboutText2 from "../assets/about_text_segments/2.md?raw";
import AboutText3 from "../assets/about_text_segments/3.md?raw";
import AboutText4 from "../assets/about_text_segments/4.md?raw";
import AboutText5 from "../assets/about_text_segments/5.md?raw";
import AboutText6 from "../assets/about_text_segments/6.md?raw";

interface SettingsViewProps {
    settings: Settings;
    toggleShowMenuNames: () => void;
    toggleHighContrastMode: () => void;
    toggleLargeFontMode: () => void;
}
export function SettingsView({ settings, toggleShowMenuNames, toggleHighContrastMode, toggleLargeFontMode }: SettingsViewProps) {

    let s_h1 = {};
    if (settings.HighContrastMode) {
        s_h1 = {
            fontSize: '1.75rem',
            fontWeight: '900',
            display: 'inline-block',
            color: 'var(--high-contrast-accent-color)',
            margin: '1rem 0',
            width: '100%',
            whiteSpace: 'normal',
            overflowWrap: 'break-word',  
            wordBreak: 'break-word',     
            hyphens: 'auto',
        }
    } else {
        s_h1 = {
            fontSize: '2.25rem',
            fontWeight: '900',
            background: settings.HighContrastMode ? 'var(--high-contrast-accent-color)' : 'var(--purple-gradient)',
            display: 'inline-block',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            margin: '1rem 0',
            width: '100%',
            whiteSpace: 'normal',
            overflowWrap: 'break-word',  
            wordBreak: 'break-word',     
            hyphens: 'auto',
        }
    }
    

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
            <h1 style={s_h1}>Ustawienia</h1>
            <section>
                <CategoryName settings={settings} icon={StyleSVG} name="Opcje wyświetlania" />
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
            <DividerLine settings={settings} />
            <Url settings={settings} url="https://github.com/Dek-Studio/CyberRadar-Mobile/issues/new" icon={BugReportSVG} text="Zgłaszanie błędów w aplikacji" important />
            <Url settings={settings} url="https://cyberradar.arekmas.pl" icon={WebsiteSVG} text="Wersja przeglądarkowa aplikacji" />
            <DividerLine settings={settings} />
            <section>
                <Text settings={settings} text={`**Wersja aplikacji:** ${packageInfo.version}`} />
                <Text settings={settings} text={AboutText1} />
                <Text settings={settings} text={AboutText2} />
                <Text settings={settings} text={AboutText3} />
                <Text settings={settings} text={AboutText4} />
                <Text settings={settings} text={AboutText5} />
                <Url settings={settings} url="https://buymeacoffee.com/cyberradar" icon={buyMeACoffeeSVG} text="Wesprzyj projekt" important />
                <Text settings={settings} text={AboutText6} />
                <Url settings={settings} url="https://docs.google.com/forms/d/e/1FAIpQLSdHtFpCcaiPr_F757Fu8kBLQ7lVptsNWJtR3nCS3jClH8Ebvg/viewform?usp=dialog" icon={surveySVG} text="Ankieta użytkowników" important />
            </section>
            <DividerLine settings={settings} />
            <section>
                <Url settings={settings} url="https://cyberradar.fyi/regulamin" icon={gavelSvg} text="Regulamin" />
                <Url settings={settings} url="https://cyberradar.fyi/polityka-prywatnosci" icon={policySvg} text="Polityka prywatności" />
            </section>
            <DividerLine settings={settings} />
            <section>
                <Url settings={settings} url="https://github.com/Dek-Studio/CyberRadar-Mobile" icon={GitHubSVG} text="Repozytorium aplikacji mobilnej" />
                <Url settings={settings} url="https://github.com/Dek-Studio/CyberRadar-Web" icon={GitHubSVG} text="Repozytorium aplikacji przeglądarkowej" />
                <Url settings={settings} url="https://github.com/Dek-Studio/CyberRadar-Backend" icon={GitHubSVG} text="Repozytorium serwera API" />
                <Url settings={settings} url="https://cert.pl" icon={CertSVG} text="Autorzy ostrzeżeń" aspect_ratio="202.46/52.29" />
            </section>

            <FooterFiller />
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
    
    const s_h3 = {
        margin: 0,
        padding: 0,
        width: '100%',
        whiteSpace: 'normal',
        overflowWrap: 'break-word',  
        wordBreak: 'break-word',     
        hyphens: 'auto',
        fontSize: '1.25rem',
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
                <h3 style={s_h3}>{setting_name}</h3>
            </div>
            <p style={s_description}>{setting_description}</p>
        </div>
    );
}

function Text( { settings, text }: { settings: Settings, text: string } ) {
    const s_text = {
        color: settings.HighContrastMode ? 'var(--high-contrast-text-color)' : 'var(--text-color)',
        fontSize: '1rem',
        textAlign: 'justify',
        hyphens: 'auto',
        WebkitHyphens: 'auto',
        MozHyphens: 'auto',
        msHyphens: 'auto',
        textJustify: 'inter-word',
        margin: '1rem 0 1rem 0',
    } as React.CSSProperties

    const parsed_text = marked.parse(text);

    return (
        <p className={settings.HighContrastMode ? 'high-contrast-markdown-container' : 'markdown-container'} style={s_text} dangerouslySetInnerHTML={{ __html: parsed_text }} />
    );
}

function Url( { settings, url, text, icon, aspect_ratio, important }: { settings: Settings, url: string, text: string, icon?: string, aspect_ratio?: string, important?: boolean } ) {

    let s_button = {} as React.CSSProperties;

    if (important) {
        s_button = {
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'flex-start',
            gap: '1rem',
            border: 'none',
            padding: '15px 20px',
            margin: '1rem 0 1rem 0',
            textAlign: 'left',
            width: '100%',

            background: settings.HighContrastMode ? 'var(--high-contrast-accent-color)' : 'transparent',
            backdropFilter: settings.HighContrastMode ? '' : 'blur(1.5rem)',
            backgroundColor: settings.HighContrastMode ? 'var(--high-contrast-background-color)' : 'color-mix(in srgb, var(--accent-color) 10%, transparent)',
            borderRadius: '.5rem',
            boxShadow: settings.HighContrastMode ? '0 0 0 2px var(--high-contrast-text-color)' : 'inset 0 0 12px .5px color-mix(in srgb, var(--accent-color) 80%, transparent)',

            color: settings.HighContrastMode ? 'var(--high-contrast-accent-color)' : 'var(--accent-color)',
            fontSize: '1.05rem',
        }
    } else {
        s_button = {
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'flex-start',
            gap: '1rem',
            border: 'none',
            padding: '15px 20px',
            margin: '1rem 0 1rem 0',
            textAlign: 'left',
            width: '100%',

            background: settings.HighContrastMode ? 'var(--high-contrast-accent-color)' : 'transparent',
            backdropFilter: settings.HighContrastMode ? '' : 'blur(1.5rem)',
            backgroundColor: settings.HighContrastMode ? 'var(--high-contrast-background-color)' : 'color-mix(in srgb, var(--text-color) 3%, transparent)',
            borderRadius: '.5rem',
            boxShadow: settings.HighContrastMode ? '0 0 0 2px var(--high-contrast-text-color)' : 'inset 0 0 12px .5px color-mix(in srgb, var(--text-color) 80%, transparent)',

            color: settings.HighContrastMode ? 'var(--high-contrast-accent-color)' : 'var(--text-color)',
            fontSize: '1.05rem',
        }
    }

    if (!aspect_ratio) {
        aspect_ratio = '1';
    }
    const s_icon = {
        aspectRatio: aspect_ratio,
        padding: '0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0',
        height: '1.25rem',
        width: 'auto',
    } as React.CSSProperties

    if (icon) { 
        return (
            <>
            <button style={s_button} onClick={() => { openUrl(url) } }>
                <figure style={s_icon} dangerouslySetInnerHTML={{ __html: icon }} />
                {text}
            </button>
            </>
        );
    }
    else {
        return (
            <>
            <button style={s_button} onClick={() => { openUrl(url) } }>
                {text}
            </button>
            </>
        );
    }

}

function CategoryName( { settings, name, icon }: { settings: Settings, name: string, icon?: string } ) {
    const s_container = {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: '0.75rem',
        margin: '0 0 1rem 0',
    } as React.CSSProperties

    const s_text = {
        fontSize: '1.5rem',
        fontWeight: '600',
        color: settings.HighContrastMode ? 'var(--high-contrast-text-color)' : 'var(--text-color)',
        width: '100%',
        whiteSpace: 'normal',
        overflowWrap: 'break-word',  
        wordBreak: 'break-word',     
        hyphens: 'auto',
    } as React.CSSProperties

    const s_icon = {
        aspectRatio: 1,
        padding: '0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0',
        height: '2rem',
        width: 'auto',
    } as React.CSSProperties

    if (icon) {
        return (
            <div style={s_container}>
                <figure style={s_icon} dangerouslySetInnerHTML={{ __html: icon }} />
                <h2 style={s_text}>{name}</h2>
            </div>
        );
    }
    else {
        return (
            <div>
                <h2 style={s_text}>{name}</h2>
            </div>
        );
    }
}

function DividerLine( { settings }: { settings: Settings } ) {
    const s_divider = {
        width: '100%',
        height: '1px',
        backgroundColor: settings.HighContrastMode ? 'var(--high-contrast-text-color)' : 'var(--text-color)',
        margin: '1rem 0',
    } as React.CSSProperties

    return (
        <div style={s_divider} />
    );
}