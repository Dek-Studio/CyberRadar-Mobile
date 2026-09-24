import React from "react"
import { View } from "../enums.ts"

import { Settings } from "../interfaces.ts"

import HomeOutlined from "../assets/menu_icons/home.svg?raw"
import HomeFilled from "../assets/menu_icons/home_fill.svg?raw"
import AdvisoriesOutlined from "../assets/menu_icons/advisories.svg?raw"
import AdvisoriesFilled from "../assets/menu_icons/advisories_fill.svg?raw"
import TutorialsOutlined from "../assets/menu_icons/tutorials.svg?raw"
import TutorialsFilled from "../assets/menu_icons/tutorials_fill.svg?raw"
import VerifierOutlined from "../assets/menu_icons/verify.svg?raw"
import VerifierFilled from "../assets/menu_icons/verify_fill.svg?raw"
import SettingsOutlined from "../assets/menu_icons/settings.svg?raw"
import SettingsFilled from "../assets/menu_icons/settings_fill.svg?raw"

// ============================================

interface BottomMenuProps {
    active_view: View,
    settings: Settings,
    advisories_fn: () => void,
    tutorials_fn: () => void,
    home_fn: () => void,
    verifier_fn: () => void,
    settings_fn: () => void
}

export function BottomMenu({ settings, active_view, advisories_fn, tutorials_fn, home_fn, verifier_fn, settings_fn }: BottomMenuProps) {

    const isDarkMode = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

    const s_nav = {
        flexShrink: '0',
        width: '100vw',
        height: 'calc(75px + env(safe-area-inset-bottom, 30px))',
        paddingBottom: 'env(safe-area-inset-bottom, 30px)',
        display: 'flex',
        justifyContent: 'space-between',

        backgroundColor: settings.HighContrastMode ? 'var(--high-contrast-background-color)' :(isDarkMode ? 'var(--dark-background-color)' : 'var(--light-background-color)'),
    } as React.CSSProperties

    const s_button_base = {
        height: '100%',
        width: '17.5%',
        flexGrow: '0',
        flexShrink: '0',
        minWidth: '0',

        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '5px',

        backgroundColor: 'transparent',
        border: 'none',
        outline: 'none',

        color: settings.HighContrastMode ? 'var(--high-contrast-text-color)' :(isDarkMode ? 'var(--dark-text-color)' : 'var(--light-text-color)'),
    } as React.CSSProperties

    const s_button_current = {
        height: '100%',
        width: '17.5%',
        flexGrow: '0',
        flexShrink: '0',
        minWidth: '0',

        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '5px',

        border: 'none',

        color: settings.HighContrastMode ? 'var(--high-contrast-accent-color)' :(isDarkMode ? 'var(--dark-accent-color)' : 'var(--light-accent-color)'),

        boxShadow: settings.HighContrastMode ? '0 -4px 0 var(--high-contrast-accent-color)' :(isDarkMode ? '0 -4px 0 var(--dark-accent-color)' : '0 -4px 0 var(--light-accent-color)'),
        backgroundColor: settings.HighContrastMode ? 'color-mix(in srgb, var(--high-contrast-accent-color) 15%, transparent)' :(isDarkMode ? 'color-mix(in srgb, var(--dark-accent-color) 15%, transparent)' : 'color-mix(in srgb, var(--light-accent-color) 15%, transparent)'),
    } as React.CSSProperties

    const s_title = {
        padding: '0px',
        margin: '0px',
        fontWeight: '700',
        fontSize: '0.75rem',
        display: settings.ShowMenuNames ? 'block' : 'none',
    } as React.CSSProperties

    return (
        <>
        <nav style={s_nav}>

            <button style={ active_view === View.Advisories ? s_button_current : s_button_base } onClick={advisories_fn}>
                <AdvisoriesIcon filled={active_view === View.Advisories ? true : false} />
                <span style={s_title} >Alerty</span>
            </button>

            <button style={ active_view === View.Tutorials ? s_button_current : s_button_base } onClick={tutorials_fn}>
                <TutorialsIcon filled={active_view === View.Tutorials ? true : false} />
                <span style={s_title} >Poradniki</span>
            </button>

            <button style={ active_view === View.Home ? s_button_current : s_button_base } onClick={home_fn}>
                <HomeIcon filled={active_view === View.Home ? true : false} />
                <span style={s_title} >Start</span>
            </button>

            <button style={ active_view === View.Verifier ? s_button_current : s_button_base } onClick={verifier_fn}>
                <VerifierIcon filled={active_view === View.Verifier ? true : false} />
                <span style={s_title} >Sprawdź</span>
            </button>

            <button style={ active_view === View.Settings ? s_button_current : s_button_base } onClick={settings_fn}>
                <SettingsIcon filled={active_view === View.Settings ? true : false} />
                <span style={s_title} >Opcje</span>
            </button>

        </nav>
        </>
    )
}

function HomeIcon( { filled}: {filled: boolean} ) {

    let svg: { __html: string | TrustedHTML };

    const s_figure = {
        aspectRatio: '1',
        margin: '0',
    } as React.CSSProperties

    if (filled) {
        svg = { __html: HomeFilled }
    } else {
        svg = { __html: HomeOutlined }
    }

    return (
        <>
            <figure style={s_figure} dangerouslySetInnerHTML={svg}/>
        </>
    )
}
function AdvisoriesIcon( { filled}: {filled: boolean} ) {
    
    let svg: { __html: string | TrustedHTML };

    const s_figure = {
        aspectRatio: '1',
        margin: '0',
    } as React.CSSProperties

    if (filled) {
        svg = { __html: AdvisoriesFilled }
    } else {
        svg = { __html: AdvisoriesOutlined }
    }
    
    return (
        <>
            <figure style={s_figure} dangerouslySetInnerHTML={svg}/>
        </>
    )
}
function TutorialsIcon( { filled}: {filled: boolean} ) {

    let svg: { __html: string | TrustedHTML };

    const s_figure = {
        aspectRatio: '1',
        margin: '0',
    } as React.CSSProperties

    if (filled) {
        svg = { __html: TutorialsFilled }
    } else {
        svg = { __html: TutorialsOutlined }
    }

    return (
        <>
            <figure style={s_figure} dangerouslySetInnerHTML={svg}/>
        </>
    )
}
function VerifierIcon( { filled}: {filled: boolean} ) {
    
    let svg: { __html: string | TrustedHTML };
    
    const s_figure = {
        aspectRatio: '1',
        margin: '0',
    } as React.CSSProperties

    if (filled) {
        svg = { __html: VerifierFilled }
    } else {
        svg = { __html: VerifierOutlined }
    }
    
    return (
        <>
            <figure style={s_figure} dangerouslySetInnerHTML={svg}/>
        </>
    )
}
function SettingsIcon( { filled}: {filled: boolean} ) {

    let svg: { __html: string | TrustedHTML };

    const s_figure = {
        aspectRatio: '1',
        margin: '0',
    } as React.CSSProperties

    if (filled) {
        svg = { __html: SettingsFilled }
    } else {
        svg = { __html: SettingsOutlined }
    }

    return (
        <>
            <figure style={s_figure} dangerouslySetInnerHTML={svg}/>
        </>
    )
}