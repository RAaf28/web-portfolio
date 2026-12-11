"use client";

import { useRef, useState, type FormEvent } from "react";
import type { AppId } from "@/lib/data/apps";
import { projects, type ProjectSlug } from "@/lib/data/projects";

type TerminalAppProps = {
  onOpenApp: (appId: AppId) => void;
  onOpenProject: (slug: ProjectSlug) => void;
};

type LogEntry = {
  id: number;
  kind: "input" | "output" | "error";
  text: string;
};

const SUGGESTED_COMMANDS = ["help", "projects", "about", "experience", "skills", "contact", "resume"];

const INITIAL_LOGS: LogEntry[] = [
  {
    id: 1,
    kind: "output",
    text: "Rafly OS Portfolio Command Router (read-only navigation shell). Type 'help' for commands.",
  },
];

export default function TerminalApp({ onOpenApp, onOpenProject }: TerminalAppProps) {
  const [input, setInput] = useState("");
  const [logs, setLogs] = useState<LogEntry[]>(INITIAL_LOGS);
  const nextIdRef = useRef(2);
  const inputRef = useRef<HTMLInputElement>(null);

  const appendLog = (kind: LogEntry["kind"], text: string) => {
    const id = nextIdRef.current++;
    setLogs((prev) => [...prev, { id, kind, text }]);
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    appendLog("input", `C:\\RAFLY_OS> ${trimmed}`);
    const normalized = trimmed.toLowerCase();
    const parts = normalized.split(/\s+/);
    const cmd = parts[0];
    const arg = parts[1];

    switch (cmd) {
      case "help":
        appendLog(
          "output",
          [
            "Supported navigation commands:",
            "  about       - Open ABOUT.EXE",
            "  projects    - Open PROJECTS.DIR",
            "  open <slug> - Open project (clynic | geoconnect | moneywise)",
            "  experience  - Open EXPERIENCE.LOG",
            "  languages   - Open LANGUAGES.EXE",
            "  skills      - Open SKILLS.EXE",
            "  contact     - Open CONTACT.MSG",
            "  resume      - Open RESUME.PDF",
            "  asciicam    - Open ASCIICAM.EXE",
            "  clear       - Clear terminal history",
          ].join("\n")
        );
        return;

      case "about":
      case "projects":
      case "experience":
      case "languages":
      case "skills":
      case "contact":
      case "resume":
      case "asciicam":
        onOpenApp(cmd);
        appendLog("output", `Launched ${cmd.toUpperCase()} window.`);
        return;

      case "open": {
        const match = projects.find((p) => p.slug === arg);
        if (match) {
          onOpenProject(match.slug);
          appendLog("output", `Opened ${match.name} (${match.folderName}).`);
        } else {
          appendLog(
            "error",
            `Unknown project '${arg ?? ""}'. Try: open clynic, open geoconnect, or open moneywise.`
          );
        }
        return;
      }

      case "clear":
        setLogs([]);
        return;

      default:
        appendLog(
          "error",
          `Command '${trimmed}' is not recognized. Type 'help' or click a command suggestion below.`
        );
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    runCommand(input);
    setInput("");
  };

  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="font-mono text-[11px] uppercase tracking-wider text-[#B7D1CC]">
          Quick commands:
        </span>
        {SUGGESTED_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => {
              runCommand(cmd);
              inputRef.current?.focus();
            }}
            className="rounded border border-[#A8DDE0]/35 bg-[#073B3A] px-2 py-1 font-mono text-xs text-[#E5B83F] hover:border-[#E5B83F] hover:bg-[#0B302F]"
          >
            {cmd}
          </button>
        ))}
      </div>

      <div
        className="min-h-[220px] flex-1 overflow-y-auto rounded border border-[#A8DDE0]/35 bg-[#041918] p-3.5 font-mono text-xs leading-6"
        onClick={() => inputRef.current?.focus()}
      >
        {logs.map((entry) => (
          <pre
            key={entry.id}
            className={`whitespace-pre-wrap font-mono ${
              entry.kind === "input"
                ? "text-[#E5B83F]"
                : entry.kind === "error"
                  ? "text-[#FF9E8A]"
                  : "text-[#EAF4F1]"
            }`}
          >
            {entry.text}
          </pre>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <label htmlFor="terminal-command-input" className="sr-only">
          Terminal navigation command
        </label>
        <div className="flex flex-1 items-center rounded border border-[#A8DDE0]/45 bg-[#041918] px-3 py-2 font-mono text-xs">
          <span className="mr-2 shrink-0 text-[#35C98A]" aria-hidden="true">
            C:\RAFLY_OS&gt;
          </span>
          <input
            ref={inputRef}
            id="terminal-command-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type help, projects, about..."
            autoComplete="off"
            spellCheck={false}
            className="w-full bg-transparent text-[#EAF4F1] placeholder-[#B7D1CC]/50 focus:outline-none"
          />
        </div>
        <button type="submit" className="xp-btn xp-btn-primary text-xs">
          Run
        </button>
      </form>
    </div>
  );
}
