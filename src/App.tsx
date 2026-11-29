import { useState, useEffect } from "react";

import { invoke } from "@tauri-apps/api/core";

import "./style/style.css";
import "./style/colors.css";
import "./style/markdown.css";
import "./style/verifier-result.css";

import { View } from "./enums.ts";

import { BottomMenu } from "./components/bottom_menu.tsx";

import { Settings, TutorialData } from "./interfaces.ts";
import { AdvisoryData } from "./interfaces.ts";

import { HomeView } from "./views/home.tsx";
import { AdvisoriesView } from "./views/advisories.tsx";
import { TutorialsView } from "./views/tutorials.tsx";
import { VerifierView } from "./views/verifier.tsx";
import { SettingsView } from "./views/settings.tsx";
import { AdvisoryView } from "./views/advisory.tsx";
import { TutorialView } from "./views/tutorial.tsx";

// =========================================
// App contents

function App() {
    const [view, setView] = useState<View>(View.Home);
    const [settings, setSettings] = useState<Settings>({
        ShowMenuNames: true,
        HighContrastMode: false,
        LargeFontMode: false,
    });
    const [advisories, setAdvisories] = useState<AdvisoryData[]>([]);
    const [tutorials, setTutorials] = useState<TutorialData[]>([]);
    const [previousView, setPreviousView] = useState<View>(View.Home);
    const [currentAdvisory, setCurrentAdvisory] = useState<AdvisoryData | null>(null);
    const [currentTutorial, setCurrentTutorial] = useState<TutorialData | null>(null);

    document.documentElement.style.fontSize = settings.LargeFontMode ? '130%' : '100%';

    function goBack() {
        setView(previousView);
    }
    function openAdvisory(advisory_slug: string) {
        setPreviousView(view);

        const advisory = advisories.find(a => a.slug === advisory_slug);

        if (advisory) {
            setCurrentAdvisory(advisory);
            setPreviousView(view);
            setView(View.Advisory);
        } else {
            console.error(`Advisory with slug ${advisory_slug} not found.`);
        }
    }

    function openTutorial(tutorial_slug: string) {
        setPreviousView(view);

        const tutorial = tutorials.find(t => t.slug === tutorial_slug);

        if (tutorial) {
            setCurrentTutorial(tutorial);
            setPreviousView(view);
            setView(View.Tutorial);
        } else {
            console.error(`Tutorial with slug ${tutorial_slug} not found.`);
        }
    }

    const s_app = {
        width: '100dvw',
        height: '100dvh',
        display: 'flex',
        flexDirection: 'column',

        '--bold-text-color': settings.HighContrastMode ? 'var(--high-contrast-text-color)' : 'var(--text-color-bright)',
        '--anchor-color': settings.HighContrastMode ? 'var(--high-contrast-accent-color)' : 'var(--accent-color)',

        backgroundImage: settings.HighContrastMode ? '' : 'var(--background-mesh-gradient-image)',
        backgroundSize: 'var(--background-mesh-gradient-size)',

        backgroundColor: settings.HighContrastMode ? 'var(--high-contrast-background-color)' : 'var(--background-color)',
        color: settings.HighContrastMode ? 'var(--high-contrast-text-color)' : 'var(--text-color)',
    } as React.CSSProperties

    function toggleMenuNames() {
        setSettings(prevSettings => ({
            ...prevSettings,
            ShowMenuNames: !prevSettings.ShowMenuNames
        }));
    }
    function toggleHighContrastMode() {
        setSettings(prevSettings => ({
            ...prevSettings,
            HighContrastMode: !prevSettings.HighContrastMode
        }));
    }
    function toggleLargeFontMode() {
        setSettings(prevSettings => ({
            ...prevSettings,
            LargeFontMode: !prevSettings.LargeFontMode
        }));
    }

    function setViewHome() { setView(View.Home) };
    function setViewAdvisories() { setView(View.Advisories) };
    function setViewTutorials() { setView(View.Tutorials) };
    function setViewVerifier() { setView(View.Verifier) };
    function setViewSettings() { setView(View.Settings) };
    

    async function refreshAdvisories() {
        try {
            // 1. Tell Rust to fetch the latest network data and save it to state
            await invoke('update_advisories');

            // 2. ONLY after that finishes, grab the updated state from Rust
            const fetched_advisories = await invoke<AdvisoryData[]>('get_advisories');

            console.log("Fetched advisories:", fetched_advisories);
            setAdvisories(fetched_advisories);
        } catch (e) {
            // This catch block will successfully catch errors from either invoke call!
            console.error("Failed to update or load advisories with error:", e);
        }
    }

    async function refreshTutorials() {
        try {
            // 1. Tell Rust to fetch the latest network data and save it to state
            await invoke("update_tutorials");

            // 2. ONLY after that finishes, grab the updated state from Rust
            const fetched_tutorials = await invoke<TutorialData[]>("get_tutorials");

            console.log("Fetched tutorials:", fetched_tutorials);
            setTutorials(fetched_tutorials);
        } catch (e) {
            // This catch block will successfully catch errors from either invoke call!
            console.error("Failed to update or load tutorials with error:", e);
        }
    }

    useEffect(() => {
        refreshAdvisories();
        refreshTutorials();
    }, [])


    return (
        <>
        <div style={s_app} className="App">
            <Viewport update_tutorials={refreshTutorials} currentTutorial={currentTutorial} openTutorial={openTutorial} tutorials={tutorials} toggleLargeFontMode={toggleLargeFontMode} go_back={goBack} current_advisory={currentAdvisory} openAdvisory={openAdvisory} active_view={view} settings={settings} advisories={advisories} toggleMenuNames={toggleMenuNames} toggleHighContrastMode={toggleHighContrastMode} update_advisories={refreshAdvisories} setView={setView}></Viewport>
            <BottomMenu settings={settings} active_view={view} home_fn={setViewHome} advisories_fn={setViewAdvisories} tutorials_fn={setViewTutorials} verifier_fn={setViewVerifier} settings_fn={setViewSettings} />
        </div>
        </>
    );
}

interface viewportProps {
    active_view: View;
    settings: Settings;
    advisories: AdvisoryData[];
    toggleMenuNames: () => void;
    toggleHighContrastMode: () => void;
    update_advisories: () => Promise<void>;
    setView: (view: View) => void;
    openAdvisory: (advisory_slug: string) => void;
    current_advisory: AdvisoryData | null;
    go_back: () => void;
    toggleLargeFontMode: () => void;
    tutorials: TutorialData[];
    openTutorial: (tutorial_slug: string) => void;
    currentTutorial: TutorialData | null;
    update_tutorials: () => void;
}
function Viewport({ update_tutorials, currentTutorial, toggleLargeFontMode, current_advisory, active_view, settings, advisories, toggleMenuNames, toggleHighContrastMode, update_advisories, setView, openAdvisory, go_back, tutorials, openTutorial }: viewportProps) {

    const s_main = {
        position: 'relative',
        flexGrow: '1',
        overflowY: 'auto',
        marginTop: 'max(24px, env(safe-area-inset-top, 24px))',
    } as React.CSSProperties

    function render_current_view() {
        switch (active_view) {
            case View.Home:
                return <HomeView openAdvisory={openAdvisory} settings={settings} advisories={advisories} update_advisories={update_advisories} setView={setView} />
            case View.Advisories:
                return <AdvisoriesView openAdvisory={openAdvisory} update_advisories={update_advisories} advisories={advisories} settings={settings} />
            case View.Tutorials:
                return <TutorialsView update_tutorials={update_tutorials} settings={settings} tutorials={tutorials} openTutorial={openTutorial} />
            case View.Verifier:
                return <VerifierView settings={settings} />
            case View.Settings:
                return <SettingsView toggleLargeFontMode={toggleLargeFontMode} settings={settings} toggleShowMenuNames={toggleMenuNames} toggleHighContrastMode={toggleHighContrastMode} />
            case View.Advisory:
                return <AdvisoryView settings={settings} go_back={go_back} advisory_data={current_advisory} />
            case View.Tutorial:
                return <TutorialView settings={settings} go_back={go_back} tutorial_data={currentTutorial} />
        }
    }


    return (
        <>
        <main style={s_main}>
            {render_current_view()}
        </main>
        </>
    );
}

export default App;