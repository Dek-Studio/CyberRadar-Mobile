import React, { useRef, useState } from "react";
import FooterFiller from "../components/fillers";
import { Settings } from "../interfaces";
import { invoke } from "@tauri-apps/api/core";

enum VerifierMode {
    Url,
    Telephone,
    Message,
}

export function VerifierView({ settings }: { settings: Settings }) {
    const [checkResult, setCheckResult] = useState<string | null>(null);
    const [checkResultCategories, setCheckResultCategories] = useState<string[] | null>(null);
    const [isChecking, setIsChecking] = useState<boolean>(false);
    const [mode, setMode] = useState<VerifierMode>(VerifierMode.Url);

    function setModeUrl() {
        setMode(VerifierMode.Url);
    }
    function setModeMessage() {
        setMode(VerifierMode.Message);
    }
    function setModeTelephone() {
        setMode(VerifierMode.Telephone);
    }

    const s_header_1 = {
        fontSize: "2.5rem",
        fontWeight: "900",
        background: settings.HighContrastMode
            ? "var(--high-contrast-accent-color)"
            : "var(--purple-gradient)",
        display: "inline-block",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        margin: "1rem 0",
    } as React.CSSProperties;

    const s_subtitle = {
        fontSize: "1rem",
        fontWeight: "400",
        color: settings.HighContrastMode
            ? "var(--high-contrast-text-color)"
            : "var(--text-color)",
        margin: "0 0 2rem 0",
    } as React.CSSProperties;

    const s_fade = {
        width: "100%",
        height: "100%",
        overflowY: "auto",
        padding: "1.5rem",
        WebkitMaskImage: settings.HighContrastMode
            ? "linear-gradient(180deg,rgba(0, 0, 0, 1) 95%, rgba(0, 0, 0, 0) 98%)"
            : "linear-gradient(180deg, black 80%, transparent 98%)",
        maskImage: settings.HighContrastMode
            ? "linear-gradient(180deg,rgba(0, 0, 0, 1) 95%, rgba(0, 0, 0, 0) 98%)"
            : "linear-gradient(to bottom, black 80%, transparent 98%)",
    } as React.CSSProperties;

    return (
        <>
            <div style={s_fade}>
                <h1 style={s_header_1}>Sprawdź</h1>
                <p style={s_subtitle}>
                    Narzędzie do szybkiej weryfikacji podejrzanych linków, wiadomości oraz numerów telefonów, które pomoże Ci ocenić ryzyko oszustwa zanim podejmiesz działanie.
                </p>

                <ModeSelector
                    setMsg={setModeMessage}
                    setPhone={setModeTelephone}
                    setUrl={setModeUrl}
                    setCheckResult={setCheckResult}
                    setCheckResultCategories={setCheckResultCategories}
                    mode={mode}
                    settings={settings}
                />

                <VerifierInputBox
                    mode={mode}
                    settings={settings}
                    setCheckResult={setCheckResult}
                    setCheckResultCategories={setCheckResultCategories}
                    isChecking={isChecking}
                    setIsChecking={setIsChecking}
                />

                <VerifierResult checkResult={checkResult} settings={settings} checkResultCategories={checkResultCategories} />

                <FooterFiller />
            </div>
        </>
    );
}

function ModeSelector({
    setUrl,
    setPhone,
    setMsg,
    setCheckResult,
    setCheckResultCategories,
    mode,
    settings,
}: {
    setUrl: () => void;
    setPhone: () => void;
    setMsg: () => void;
    setCheckResult: React.Dispatch<React.SetStateAction<string | null>>;
    setCheckResultCategories: React.Dispatch<React.SetStateAction<string[] | null>>;
    mode: VerifierMode;
    settings: Settings;
}) {
    const s_center = {
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
    } as React.CSSProperties;

    const s_container = {
        // background
        background: settings.HighContrastMode
            ? "var(--high-contrast-accent-color)"
            : "transparent",
        backdropFilter: settings.HighContrastMode ? "" : "blur(1.5rem)",
        backgroundColor: settings.HighContrastMode
            ? "var(--high-contrast-background-color)"
            : "color-mix(in srgb, var(--text-color) 3%, transparent)",
        boxShadow: settings.HighContrastMode
            ? "0 0 0 2px var(--high-contrast-text-color)"
            : "inset 0 0 12px .5px color-mix(in srgb, var(--text-color) 80%, transparent)",

        // layout
        padding: "7.5px",
        display: "flex",
        flexWrap: "wrap",
        gap: "3px",
        borderRadius: "25px",
        width: "fit-content",
        justifyContent: "center",
        maxWidth: "110%",
    } as React.CSSProperties;

    const s_button = {
        backgroundColor: "transparent",
        borderRadius: "4000000px",
        border: settings.HighContrastMode
            ? "var(--high-contrast-text-color) 2px solid"
            : "none",
        padding: "6px 10px",
        color: settings.HighContrastMode
            ? "var(--high-contrast-text-color)"
            : "var(--text-color-bright)",
        fontWeight: 600,
    } as React.CSSProperties;

    const s_button_active = {
        // Background
        background: settings.HighContrastMode
            ? "var(--high-contrast-accent-color)"
            : "transparent",
        backdropFilter: settings.HighContrastMode ? "" : "blur(1.5rem)",
        backgroundColor: settings.HighContrastMode
            ? "var(--high-contrast-accent-color)"
            : "color-mix(in srgb, var(--accent-color) 35%, transparent)",
        boxShadow: settings.HighContrastMode
            ? "0 0 0 2px var(--high-contrast-text-color)"
            : "inset 0 0 12px .5px color-mix(in srgb, var(--accent-color) 95%, transparent)",

        border: "none",
        color: settings.HighContrastMode
            ? "var(--high-contrast-text-color)"
            : "var(--text-color-bright)",

        borderRadius: "4000000px",
        padding: "6px 10px",
        fontWeight: 600,
    } as React.CSSProperties;

    return (
        <>
            <div style={s_center}>
                <div style={s_container}>
                    <button
                        style={
                            mode === VerifierMode.Url
                                ? s_button_active
                                : s_button
                        }
                        onClick={() => {
                            setUrl();
                            setCheckResult(null);
                            setCheckResultCategories(null);
                        }}
                    >
                        LINK
                    </button>
                    <button
                        style={
                            mode === VerifierMode.Telephone
                                ? s_button_active
                                : s_button
                        }
                        onClick={() => {
                            setPhone();
                            setCheckResult(null);
                            setCheckResultCategories(null);
                        }}
                    >
                        NUMER
                    </button>
                    <button
                        style={
                            mode === VerifierMode.Message
                                ? s_button_active
                                : s_button
                        }
                        onClick={() => {
                            setMsg();
                            setCheckResult(null);
                            setCheckResultCategories(null);
                        }}
                    >
                        WIADOMOŚĆ
                    </button>
                </div>
            </div>
        </>
    );
}

function VerifierInputBox({
    mode,
    settings,
    setCheckResult,
    setCheckResultCategories,
    isChecking,
    setIsChecking,
}: {
    mode: VerifierMode;
    settings: Settings;
    setCheckResult: React.Dispatch<React.SetStateAction<string | null>>;
    setCheckResultCategories: React.Dispatch<React.SetStateAction<string[] | null>>;
    isChecking: boolean;
    setIsChecking: React.Dispatch<React.SetStateAction<boolean>>;
}) {
    const inputRef = useRef<HTMLInputElement>(null);
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const s_center = {
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
    } as React.CSSProperties;

    const s_container = {
        margin: "1.5rem",
        minWidth: "85%",
        maxWidth: "100%",
        display: "flex",
        flexDirection: "column",
        gap: "5px",
        position: "relative",
    } as React.CSSProperties;

    const s_small_input = {
        background: settings.HighContrastMode
            ? "var(--high-contrast-accent-color)"
            : "transparent",
        backdropFilter: settings.HighContrastMode ? "" : "blur(1.5rem)",
        backgroundColor: settings.HighContrastMode
            ? "var(--high-contrast-background-color)"
            : "color-mix(in srgb, var(--text-color) 3%, transparent)",
        boxShadow: settings.HighContrastMode
            ? "0 0 0 2px var(--high-contrast-text-color)"
            : "inset 0 0 12px .5px color-mix(in srgb, var(--text-color) 80%, transparent)",
        border: "none",
        borderRadius: ".5rem",
        color: "var(--text-color-bright)",
        padding: "10px",
        width: "100%",
        fontSize: "1rem",
    } as React.CSSProperties;

    const s_large_input = {
        background: settings.HighContrastMode
            ? "var(--high-contrast-accent-color)"
            : "transparent",
        backdropFilter: settings.HighContrastMode ? "" : "blur(1.5rem)",
        backgroundColor: settings.HighContrastMode
            ? "var(--high-contrast-background-color)"
            : "color-mix(in srgb, var(--text-color) 3%, transparent)",
        boxShadow: settings.HighContrastMode
            ? "0 0 0 2px var(--high-contrast-text-color)"
            : "inset 0 0 12px .5px color-mix(in srgb, var(--text-color) 80%, transparent)",
        borderRadius: ".5rem",
        color: "var(--text-color-bright)",
        width: "100%",
        flexGrow: 1,
        fontSize: "1rem",
        padding: "10px",
        resize: "vertical",
        minHeight: "7rem",
    } as React.CSSProperties;

    const s_button = {
        background: settings.HighContrastMode
            ? "var(--high-contrast-accent-color)"
            : "transparent",
        backdropFilter: settings.HighContrastMode ? "" : "blur(1.5rem)",
        backgroundColor: settings.HighContrastMode
            ? "var(--high-contrast-accent-color)"
            : "color-mix(in srgb, var(--accent-color) 35%, transparent)",
        boxShadow: settings.HighContrastMode
            ? "0 0 0 2px var(--high-contrast-text-color)"
            : "inset 0 0 12px .5px color-mix(in srgb, var(--accent-color) 95%, transparent)",
        border: "none",
        borderRadius: ".5rem",
        width: "100%",
        flexGrow: 1,
        color: "var(--text-color-bright)",
        fontSize: "1rem",
        fontWeight: 700,
        padding: "10px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",

        filter: isChecking ? `brightness(0.6)` : `none`,
    } as React.CSSProperties;

    const s_unavailable = {
        position: "absolute",
        inset: "-10px",
        zIndex: 30,
        background: settings.HighContrastMode
            ? "var(--high-contrast-accent-color)"
            : "transparent",
        backdropFilter: settings.HighContrastMode ? "" : "blur(5rem)",
        backgroundColor: settings.HighContrastMode
            ? "var(--high-contrast-accent-color)"
            : "color-mix(in srgb, var(--red-color) 40%, color-mix(in srgb, var(--alternative-background-color) 75%, transparent))",
        boxShadow: settings.HighContrastMode
            ? "0 0 0 2px var(--high-contrast-text-color)"
            : "inset 0 0 12px .5px color-mix(in srgb, var(--red-color) 100%, transparent)",
        border: "none",
        borderRadius: ".5rem",
        textAlign: "center",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontWeight: 900,
        color: settings.HighContrastMode ? 'var(--high-contrast-background-color)' : "var(--red-color)",
        fontSize: "1.25rem",
        padding: "20px",
    } as React.CSSProperties;

    const PLACEHOLDERS: Record<VerifierMode, string> = {
        [VerifierMode.Url]: "https://example.org/",
        [VerifierMode.Message]: "Wklej lub wpisz treść wiadomości...",
        [VerifierMode.Telephone]: "123 456 789",
    };

    const handleCheck = () => {
        if (!isChecking) {
            const query =
                mode === VerifierMode.Message
                    ? (textareaRef.current?.value ?? "")
                    : (inputRef.current?.value ?? "");
            setCheckResult(null);
            setCheckResultCategories(null);
            check(query, setCheckResult, setCheckResultCategories, setIsChecking, mode);
        }
    };

    return (
        <>
            <div style={s_center}>
                <div style={s_container}>
                    {mode === VerifierMode.Message ? (
                        <textarea
                            ref={textareaRef}
                            style={s_large_input}
                            placeholder={
                                PLACEHOLDERS[mode] ??
                                "Wklej lub wpisz treść wiadomości..."
                            }
                        />
                    ) : (
                        <input
                            ref={inputRef}
                            style={s_small_input}
                            type="text"
                            placeholder={
                                PLACEHOLDERS[mode] ?? "Wprowadź tekst..."
                            }
                        />
                    )}
                    <button
                        type="button"
                        style={s_button}
                        onClick={handleCheck}
                    >
                        {isChecking ? "SPRAWDZANIE..." : "SPRAWDŹ"}
                    </button>

                    {mode === VerifierMode.Telephone ? (
                        <div style={s_unavailable}>
                            Funkcja tymczasowo niedostępna.
                        </div>
                    ) : (
                        ""
                    )}
                </div>
            </div>
        </>
    );
}

function VerifierResult({ settings, checkResult, checkResultCategories }: { settings: Settings, checkResult: string | null, checkResultCategories: string[] | null }) {
    const s_result_box_style_default = {
        display: checkResult !== null ? `block` : `none`,

        background: settings.HighContrastMode
            ? "var(--high-contrast-accent-color)"
            : "transparent",
        backdropFilter: settings.HighContrastMode ? "" : "blur(1.5rem)",
        backgroundColor: settings.HighContrastMode
            ? "var(--high-contrast-background-color)"
            : "color-mix(in srgb, var(--text-color) 3%, transparent)",
        boxShadow: settings.HighContrastMode
            ? "0 0 0 2px var(--high-contrast-text-color)"
            : "inset 0 0 12px .5px color-mix(in srgb, var(--text-color) 80%, transparent)",
        borderRadius: ".5rem",
        color: "var(--text-color-bright)",
        width: "85%",
        flexGrow: 1,
        fontSize: "1rem",
        padding: "10px",
        resize: "vertical",
        minHeight: "7rem",

    } as React.CSSProperties;

    const s_center = {
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
    } as React.CSSProperties;

    const result_map: Record<string, { h: string; p: string, c: string }> = {
        "0-msg": {
            "h": "Bezpieczna wiadomość",
            "p": "Nie wykryto kategorii wymagających uwagi.",
            "c": settings.HighContrastMode ? "high-contrast-verifier-result-blue" : "verifier-result-blue"
        },
        "25-msg": {
            "h": "Niskie zagrożenie",
            "p": "Wykryte kategorie wymagające uwagi:",
            "c": settings.HighContrastMode ? "high-contrast-verifier-result-green" : "verifier-result-green"
        },
        "50-msg": {
            "h": "Uważaj",
            "p": "Wykryte kategorie wymagające uwagi:",
            "c": settings.HighContrastMode ? "high-contrast-verifier-result-yellow" : "verifier-result-yellow"
        },
        "75-msg": {
            "h": "Wysokie ryzyko",
            "p": "Wykryte kategorie wymagające uwagi:",
            "c": settings.HighContrastMode ? "high-contrast-verifier-result-orange" : "verifier-result-orange"
        },
        "100-msg": {
            "h": "Niebezpieczna wadomość",
            "p": "Wykryte kategorie wymagające uwagi:",
            "c": settings.HighContrastMode ? "high-contrast-verifier-result-red" : "verifier-result-red"
        },
        
        // URL check results
        "dangerous-url": {
            "h": "Niebezpieczna domena",
            "p": "Ta domena znajduje się na liście zagrożeń. Nie otwieraj jej i nie podawaj na niej żadnych danych.",
            "c":  settings.HighContrastMode ? "high-contrast-verifier-result-red" : "verifier-result-red"
        },
        "safe-url": {
            "h": "Bezpieczna domena",
            "p": "Nie znaleziono tej domeny na liście znanych zagrożeń. Mimo to zachowaj ostrożność.",
            "c": settings.HighContrastMode ? "high-contrast-verifier-result-yellow" : "verifier-result-yellow"
        },
        "invalid-url": {
            "h": "Nieprawidłowy adres",
            "p": "Możesz sprawdzać wyłącznie domeny internetowe, np. example.com. Adresy IP i adresy lokalne nie są obsługiwane.",
            "c": settings.HighContrastMode ? "high-contrast-verifier-result-red" : "verifier-result-red"
        },

        // General error
        "error": {
            "h": "Błąd",
            "p": "Napotkano błąd podczas sprawdzania treści. Sprawdź ponownie później.",
            "c": settings.HighContrastMode ? "high-contrast-verifier-result-red" : "verifier-result-red"
        },
    };

    const category_name_map: Record<string, string> = {
        "presja_czasu_naganianie": "Presja czasu lub nakłanianie do szybkiego działania",
        "bankowosc_finanse": "Bankowość, finanse",
        "podejrzane_linki_skroty": "Podejrzane skróty lub linki",
        "doplata_paczka": "Żądanie dopłaty lub innych działań związanych z paczką",
        "podstepne_wiado_znajomi": "Podejrzane wiadomości",
        "energetyka_rachunki": "Informacje o rzekomych długach i opłatach",
        "naganianie_okazje_wygrane": "Informacje o rzekomych wygranych i okazjach",
    }

    const s_current_className = checkResult
    ? (result_map[checkResult].c)
    : settings.HighContrastMode 
        ? "high-contrastverifier-result-default"
        : "verifier-result-default";

    const current_result_data = checkResult
    ? (result_map[checkResult] ?? result_map.error)
    : null;

    return (
        <>
            <div style={s_center}>
                <div style={{display: checkResult === null ? 'none' : 'block'}} className={s_current_className}>
                    <h2>{current_result_data?.h ?? ""}</h2>
                    <p>{current_result_data?.p ?? ""}</p>
                    <ul>
                        {
                            (checkResultCategories ?? []).map((category) => (
                                <li key={category}>{category_name_map[category] ?? category}</li>
                            ))
                        }
                    </ul>
                </div>
            </div>
        </>
    );
}

async function check(
    query: string,
    setCheckResult: React.Dispatch<React.SetStateAction<string | null>>,
    setCheckResultCategories: React.Dispatch<React.SetStateAction<string[] | null>>,
    setIsChecking: React.Dispatch<React.SetStateAction<boolean>>,
    mode: VerifierMode,
) {
    // setCheckResult(query);
    setIsChecking(true);

    switch (mode) {
        case VerifierMode.Message: {
            try {
                const [categories, score] = await invoke<[string[], number]>('check_msg', { payload: query });
                if (score >= 7) {
                    setCheckResult("100-msg");
                    setCheckResultCategories(categories);
                }
                else if (score >= 5) {
                    setCheckResult("75-msg");
                    setCheckResultCategories(categories);
                }
                else if (score >= 3) {
                    setCheckResult("50-msg");
                    setCheckResultCategories(categories);
                }
                else if (score >= 1) {
                    setCheckResult("25-msg");
                    setCheckResultCategories(categories);
                }
                else {
                    setCheckResult("0-msg");
                    setCheckResultCategories(categories);
                }
                setIsChecking(false);
            } catch (err) {
                console.error("Backend error:", err);
                setCheckResult("error");
                setIsChecking(false);
            }
            break;
        }
        case VerifierMode.Telephone:{
            setIsChecking(false);
            break;
        }
        case VerifierMode.Url: {
            try {
                const response = await invoke<string>('check_url', { payload: query });
                
                switch (response) {
                    case "dangerous":
                        setCheckResult("dangerous-url");
                        setIsChecking(false);
                        break;
                    case "safe":
                        setCheckResult("safe-url");
                        setIsChecking(false);
                        break;
                    case "invalid":
                        setCheckResult("invalid-url");
                        setIsChecking(false);
                        break;
                    default:
                        console.error("Fallen back to 'default' for verifier response:", response)
                        setCheckResult("error");
                        setIsChecking(false);
                        break;
                }
            } catch (err) {
                console.error("Backend error:", err);
                setCheckResult("error");
                setIsChecking(false);
            }
            break;
        }
    }
}
