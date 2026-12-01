import { useState, useRef, useEffect } from "react"
import { commands, commandsDesc, projectsMap, quickCommands } from "../lib/commands";
import { themeBg, inputTheme, PreText, HeaderTheme, themeOptions, pillBarTheme, pillTheme, promptTheme } from "../lib/themes";

const VOID_TAGS = new Set(["br", "hr", "img", "input", "meta", "link"]);

const closeOpenTags = (html) => {
    const stack = [];
    const tagPattern = /<\/?([a-zA-Z][a-zA-Z0-9]*)(?:\s[^>]*)?\/?>/g;
    for (const match of html.matchAll(tagPattern)) {
        const fullTag = match[0];
        const tagName = match[1].toLowerCase();
        if (VOID_TAGS.has(tagName) || fullTag.endsWith("/>")) continue;
        if (fullTag.startsWith("</")) {
            const idx = stack.lastIndexOf(tagName);
            if (idx !== -1) stack.splice(idx, 1);
        } else {
            stack.push(tagName);
        }
    }
    return html + stack.reverse().map((tag) => `</${tag}>`).join("");
};

export default function Home() {
    const terminalRef = useRef(null);
    const inputRef = useRef(null);
    const typeIntervalRef = useRef(null);
    const resumeIntervalRef = useRef(null);
    const resumeTimeoutRef = useRef(null);
    const [theme, setTheme] = useState("theme1");
    const [commandRunning, setCommandRunning] = useState(false);
    const [projectsFolderOpen, setprojectsFolderOpen] = useState(false);
    const [fullScreen, setFullScreen] = useState(false);
    const date = useRef(new Date().toString());
    const [commandsHistory, setCommandHistory] = useState([]);
    const [currCommand, setcurrCommand] = useState("");
    const [currInd, setcurrInd] = useState(commandsHistory.length - 1);
    const [tabSuggestions, setTabSuggestions] = useState([]);
    const { user, host, symbol } = promptTheme[theme];
    const rootLoc = (
        <span>
            <span className={`font-semibold ${user}`}>puneeth<span className={host}>@portfolio</span></span>
            <span className={`ml-2 ${symbol}`}>$</span>
        </span>
    );
    const rootLocHtml =
        `<span>` +
        `<span class="font-semibold ${user}">puneeth<span class="${host}">@portfolio</span></span>` +
        `<span class="ml-2 ${symbol}">$</span>` +
        `</span>`;
    const promptHtml = `${rootLocHtml}${projectsFolderOpen ? ' <b>projects %</b>' : ''}`;

    const [history, setHistory] = useState(`Last Updated On : ${date.current}\nRun \`--help\` to view all commands\n`);

    useEffect(() => {
        const fetchLastCommitDate = async () => {
            try {
                const response = await fetch("https://api.github.com/repos/nameispuneeth/portfolio/commits");
                const data = await response.json();
                date.current = new Date(data[0].commit.author.date).toString();
                setHistory(`Last Updated On : ${date.current}\nRun \`--help\` to view all commands\n`);
            } catch {
                date.current = new Date().toString();
            }
        }
        fetchLastCommitDate();
    }, [])


    useEffect(() => {
        if (terminalRef.current) {
            terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
        }
    }, [history, tabSuggestions, commandRunning]);

    useEffect(() => {
        return () => {
            clearInterval(typeIntervalRef.current);
            clearInterval(resumeIntervalRef.current);
            clearTimeout(resumeTimeoutRef.current);
        };
    }, []);

    useEffect(() => {
        const handleGlobalKeyDown = (e) => {
            if (!e.ctrlKey || e.metaKey || e.altKey) return;
            const key = e.key.toLowerCase();
            if (key !== "c" && key !== "z") return;

            e.preventDefault();
            const signal = key === "c" ? "^C" : "^Z";

            if (commandRunning) {
                clearInterval(typeIntervalRef.current);
                typeIntervalRef.current = null;
                clearInterval(resumeIntervalRef.current);
                resumeIntervalRef.current = null;
                clearTimeout(resumeTimeoutRef.current);
                resumeTimeoutRef.current = null;

                setHistory((prev) => `${closeOpenTags(prev)}${signal}\n`);
                setCommandRunning(false);
                setTabSuggestions([]);
                requestAnimationFrame(() => inputRef.current?.focus());
            } else {
                setHistory((prev) => `${prev}\n${promptHtml} ${currCommand}${signal}\n`);
                setcurrCommand("");
                setTabSuggestions([]);
                inputRef.current?.focus();
            }
        };

        window.addEventListener("keydown", handleGlobalKeyDown);
        return () => window.removeEventListener("keydown", handleGlobalKeyDown);
    }, [commandRunning, currCommand, promptHtml]);

    const runCommand = (rawCommand) => {
        const text = rawCommand.trim();
        const prompt = promptHtml;

        if (text === "clear") {
            setHistory(`Last Updated On : ${date.current}\nRun \`--help\` to view all commands\n`);
        } else if (text === "") {
            setHistory(prev => prev + `\n${prompt} ${text}\n`);
        } else if (text === "--help" || text === "ls") {
            let table = "<table key=>";
            for (const [cmd, desc] of commandsDesc) {
                table += `<tr><td>${cmd}</td><td> \t </td><td>${desc}</td></tr>`;
            }
            table += "</table>";
            setHistory(prev => prev + `\n${prompt} ${rawCommand}\n` + table);
        } else if (text === "cd projects") {
            setprojectsFolderOpen(true);
            setHistory(prev => prev + `\n${prompt} ${text}\n`);
            setCommandRunning(true);
            TypeWriter(`\n${commands.get(text)}\n`, 10);
        } else if (text === "cd.." || text === "cd ..") {
            setHistory(prev => prev + `\n${prompt} ${text}\n`);
            setprojectsFolderOpen(false);
        } else if (projectsMap.has(text)) {
            let newCmd = `\n${prompt} ${text}\n`;
            if (projectsFolderOpen) {
                setHistory(prev => prev + newCmd);
                setCommandRunning(true);
                TypeWriter(`\n${projectsMap.get(text)}\n`, 10);
            } else {
                newCmd += `No Such File Found In Current Directory\n`;
                setHistory(prev => prev + newCmd);
            }
        } else if (commands.has(text)) {
            setHistory(prev => prev + `\n${prompt} ${text}\n`);
            setCommandRunning(true);
            TypeWriter(`\n${commands.get(text)}\n`, 10);
        } else {
            setHistory(prev => prev + `\n${prompt} ${text}\nCommand Not Found\n`);
        }

        const nextHistory = [...commandsHistory, rawCommand];
        setCommandHistory(nextHistory);
        setcurrInd(nextHistory.length);
        setcurrCommand("");
        setTabSuggestions([]);
    };

    const bottomPills = projectsFolderOpen
        ? [
            { label: "cd ..", command: "cd .." },
            ...[...projectsMap.keys()].map((name) => ({ label: name, command: name })),
            { label: "clear", command: "clear" },
        ]
        : quickCommands;

    const getAvailableCommands = () => {
        const baseCommands = [...commands.keys(), "clear", "--help", "ls"];
        if (projectsFolderOpen) {
            return [
                ...projectsMap.keys(),
                "cd ..",
                ...baseCommands.filter((cmd) => cmd !== "cd projects"),
            ];
        }
        return baseCommands;
    };

    const getCommonPrefix = (items) => {
        if (items.length === 0) return "";
        let prefix = items[0];
        for (let i = 1; i < items.length; i++) {
            while (!items[i].toLowerCase().startsWith(prefix.toLowerCase())) {
                prefix = prefix.slice(0, -1);
                if (!prefix) return "";
            }
        }
        return prefix;
    };

    const TypeWriter = (text, speed = 20) => {
        clearInterval(typeIntervalRef.current);
        clearInterval(resumeIntervalRef.current);
        clearTimeout(resumeTimeoutRef.current);

        let i = 0;
        typeIntervalRef.current = setInterval(() => {
            let nextIdx = i + 1;
            if (text.charAt(i) === "<") {
                const closeIdx = text.indexOf(">", i);
                if (closeIdx !== -1) {
                    nextIdx = closeIdx + 1;
                }
            }
            const chunk = text.slice(i, nextIdx);
            setHistory(prev => prev + chunk);
            i = nextIdx;
            if (i >= text.length) {
                clearInterval(typeIntervalRef.current);
                typeIntervalRef.current = null;
                if (text.includes("\n0.00s\t<b class='text-green-500'>[.....................]</b>\t0%")) {
                    setCommandRunning(true);
                    setHistory(prev => prev.replace("\n0.00s\t<b class='text-green-500'>[.....................]</b>\t0%", ""));
                    animateResumeProgress();
                    resumeTimeoutRef.current = setTimeout(() => {
                        resumeTimeoutRef.current = null;
                        setCommandRunning(false);
                    }, 2000);
                } else {
                    setCommandRunning(false);
                }
            }
        }, speed);
    };
    const animateResumeProgress = () => {
        const totalDots = 23;
        let filled = 0;

        setHistory(prev =>
            prev +
            "<div class='flex sm:gap-8 gap-4 mt-0'>" +
            "<p id='fetch-time'>0.00 sec</p>" +
            "<p class='text-green-500' id='progress-bar'>[.......................]</p>" +
            "<p id='progress-perc'>0%</p>" +
            "</div>"
        );

        resumeIntervalRef.current = setInterval(() => {
            filled++;
            const perc = Math.round((filled / totalDots) * 100);
            const time = (filled * 0.05).toFixed(2);
            const progress = `[${"#".repeat(filled)}${".".repeat(totalDots - filled)}]`;

            setHistory(prev => {
                const pattern = /<div class='flex sm:gap-8 gap-4 mt-0'>.*?<\/div>/gs;
                const matches = [...prev.matchAll(pattern)];
                if (matches.length === 0) return prev;

                const lastMatch = matches[matches.length - 1];
                return (
                    prev.slice(0, lastMatch.index) +
                    `<div class='flex sm:gap-8 gap-4 mt-0'>
                    <p id='fetch-time'>${time} sec</p>
                    <p class='text-green-500' id='progress-bar'>${progress}</p>
                    <p id='progress-perc'>${perc}%</p>
                </div>` +
                    prev.slice(lastMatch.index + lastMatch[0].length)
                );
            });

            if (filled >= totalDots) {
                setHistory(prev => prev + `
                        <div class="mt-0 p-3 min-w-32 max-w-40 flex justify-center items-center gap-4 border-2 border-white rounded">
                          <div class="flex gap-2 items-center mt-0">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-file">
                              <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/>
                              <path d="M14 2v4a2 2 0 0 0 2 2h4"/>
                            </svg>
                            <p class="text-center m-0 leading-none">Resume</p>
                          </div>
                        
                          <a href="https://drive.google.com/file/d/16JtrpDo-y9_V2cuWCaSrP_JO1RgVccYU/view?usp=sharing" target="_blank" rel="noopener noreferrer"
                             class="flex items-center justify-center leading-none"
                             aria-label="Download resume">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-down-to-line">
                              <path d="M12 17V3"/>
                              <path d="m6 11 6 6 6-6"/>
                              <path d="M19 21H5"/>
                            </svg>
                          </a>
                        </div><br/>>>> Resume Fetch Successful\n`);

                clearInterval(resumeIntervalRef.current);
                resumeIntervalRef.current = null;
            }
        }, 50);
    };


    return (
        <div className={`flex flex-col justify-center items-center min-h-screen bg-[#3B3B3F] ${fullScreen ? 'p-0' : 'p-4'}`}>
            <div className={`${themeBg[theme]} flex flex-col font-mono shadow-2xl overflow-hidden
    ${fullScreen ? 'w-full h-screen m-0 rounded-none' : 'rounded-lg m-2 sm:w-[60%] w-[90%] h-[82vh] sm:h-[45rem]'}`}>
                <div className={`${HeaderTheme[theme]} w-full shrink-0 flex items-center justify-between p-1.5`}>
                    <div className="flex gap-2">
                        <div className="ml-1 bg-red-500 rounded-full w-3 h-3 cursor-pointer"></div>
                        <div className="bg-yellow-500 rounded-full w-3 h-3 cursor-pointer" onClick={() => setFullScreen(false)}></div>
                        <div className="bg-green-500 rounded-full w-3 h-3 cursor-pointer" onClick={() => setFullScreen(true)}></div>
                    </div>
                    <div className="flex justify-center items-center gap-2">
                        <h1 className="text-center text-white text-sm md:text-base sm:mr-2">puneeth -- portfolio</h1>
                    </div>
                    <div className="hidden md:block">
                        <select
                            value={theme}
                            onChange={(e) => setTheme(e.target.value)}
                            className="bg-[#1e1e1e] text-gray-200 border border-gray-600 rounded-lg px-4 hover:border-blue-400 focus:border-blue-500 focus:ring focus:ring-blue-400/40 outline-none transition-all duration-200 cursor-pointer"
                        >
                            {themeOptions.map((option) => (
                                <option key={option.id} value={option.id}>{option.label}</option>
                            ))}
                        </select>
                    </div>
                    <div className="md:hidden"></div>
                </div>
                <div className="flex-1 min-h-0 p-3 text-left overflow-y-auto" style={{ scrollBehavior: 'smooth' }} ref={terminalRef}>
                    <pre className={`${PreText[theme]} whitespace-pre-wrap mb-6`} dangerouslySetInnerHTML={{ __html: history }}
                    ></pre>
                    {!commandRunning &&
                        <div className="flex gap-1 mt-4">
                            <h1 className="shrink-0 whitespace-nowrap">
                                {rootLoc}
                                {projectsFolderOpen && <> <b>projects %</b></>}
                            </h1>
                            <input ref={inputRef} type="text" autoFocus className={`bg-transparent ${inputTheme[theme]} outline-none font-medium thick-caret flex-1 min-w-0 ml-1`} value={currCommand} onChange={(e) => {
                                setcurrCommand(e.target.value);
                                if (tabSuggestions.length > 0) setTabSuggestions([]);
                            }} onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    runCommand(e.target.value);
                                } else if (e.key === "Tab") {
                                    e.preventDefault();
                                    const query = currCommand.trimStart().toLowerCase();
                                    const matches = getAvailableCommands().filter((cmd) =>
                                        cmd.toLowerCase().startsWith(query)
                                    );
                                    if (matches.length === 1) {
                                        setcurrCommand(matches[0]);
                                        setTabSuggestions([]);
                                    } else if (matches.length > 1) {
                                        const commonPrefix = getCommonPrefix(matches);
                                        if (commonPrefix.length > query.length) {
                                            setcurrCommand(commonPrefix);
                                        }
                                        setTabSuggestions(matches);
                                    } else {
                                        setTabSuggestions([]);
                                    }
                                } else if (e.key == "ArrowDown") {
                                    if (tabSuggestions.length > 0) setTabSuggestions([]);
                                    if (currInd + 1 < commandsHistory.length) {
                                        setcurrCommand(commandsHistory[currInd + 1]);
                                        setcurrInd(currInd + 1);
                                    } else if (currInd + 1 == commandsHistory.length) {
                                        setcurrCommand("");
                                        setcurrInd(commandsHistory.length)
                                    }

                                }
                                else if (e.key == "ArrowUp") {
                                    if (tabSuggestions.length > 0) setTabSuggestions([]);
                                    if (currInd - 1 >= 0) {
                                        setcurrCommand(commandsHistory[currInd - 1]);
                                        setcurrInd(currInd - 1);
                                    }

                                }
                            }}

                            ></input>
                        </div>
                    }
                    {!commandRunning && tabSuggestions.length > 0 && (
                        <div className="flex flex-wrap gap-x-6 gap-y-1 mt-2 pl-1 text-sm">
                            {tabSuggestions.map((cmd) => (
                                <button
                                    key={cmd}
                                    type="button"
                                    onClick={() => {
                                        setcurrCommand(cmd);
                                        setTabSuggestions([]);
                                        inputRef.current?.focus();
                                    }}
                                    className="text-left opacity-80 hover:opacity-100 hover:underline cursor-pointer focus:outline-none"
                                >
                                    {cmd}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
                <div className={`shrink-0 border-t ${pillBarTheme[theme]} mt-2 px-3.5 pt-4 pb-3 flex flex-wrap gap-2`}>
                    {bottomPills.map((item) => (
                        <button
                            key={item.label}
                            type="button"
                            disabled={commandRunning}
                            onClick={() => {
                                runCommand(item.command);
                                inputRef.current?.focus();
                            }}
                            className={`rounded-full px-3.5 py-1 text-xs sm:text-sm font-mono transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${pillTheme[theme]}`}
                        >
                            {item.label}
                        </button>
                    ))}

                </div>

            </div>

        </div>
    )
}