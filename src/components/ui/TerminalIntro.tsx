"use client";

import { useEffect, useState } from "react";

const bootLines = [
  { text: "root@portfolio:~$ npm run portfolio", kind: "command" },
  { text: "[ OK ] Initializing system...", kind: "status" },
  { text: "[ OK ] Loading developer profile...", kind: "status" },
  { text: "[ OK ] Compiling projects...", kind: "status" },
  { text: "[ OK ] Establishing connection...", kind: "status" },
  { text: "Access granted.", kind: "success" },
  { text: "Welcome to my portfolio.", kind: "welcome" },
] as const;

const CHARACTER_DELAY = 9;
const LINE_PAUSE = 80;
const EXIT_DURATION = 450;

export function TerminalIntro() {
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [activeLine, setActiveLine] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let typingTimeout = 0;
    let exitTimeout = 0;
    let progressInterval = 0;

    const typeLine = (lineIndex: number, characterIndex = 0) => {
      const line = bootLines[lineIndex].text;
      const nextCharacterIndex = characterIndex + 1;

      setDisplayedLines((currentLines) => {
        const nextLines = [...currentLines];
        nextLines[lineIndex] = line.slice(0, nextCharacterIndex);
        return nextLines;
      });

      if (nextCharacterIndex < line.length) {
        typingTimeout = window.setTimeout(
          () => typeLine(lineIndex, nextCharacterIndex),
          CHARACTER_DELAY,
        );
        return;
      }

      if (lineIndex < bootLines.length - 1) {
        typingTimeout = window.setTimeout(() => {
          setActiveLine(lineIndex + 1);
          typeLine(lineIndex + 1);
        }, LINE_PAUSE);
        return;
      }

      typingTimeout = window.setTimeout(() => {
        setIsExiting(true);
        exitTimeout = window.setTimeout(() => setIsVisible(false), EXIT_DURATION);
      }, 110);
    };

    progressInterval = window.setInterval(() => {
      setProgress((currentProgress) => {
        const nextProgress = Math.min(currentProgress + 4, 100);
        if (nextProgress === 100) window.clearInterval(progressInterval);
        return nextProgress;
      });
    }, 100);

    typeLine(0);

    return () => {
      window.clearTimeout(typingTimeout);
      window.clearTimeout(exitTimeout);
      window.clearInterval(progressInterval);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className={`terminal-intro${isExiting ? " terminal-intro--exiting" : ""}`}
      aria-hidden="true"
    >
      <section className="terminal-window">
        <div className="terminal-titlebar">
          <div className="terminal-window-controls" aria-hidden="true">
            <span className="terminal-control terminal-control--close" />
            <span className="terminal-control terminal-control--minimize" />
            <span className="terminal-control terminal-control--maximize" />
          </div>
          <span className="terminal-title">portfolio — zsh</span>
          <span className="terminal-titlebar-spacer" aria-hidden="true" />
        </div>

        <div className="terminal-body">
          <div className="terminal-output">
            {bootLines.map((line, index) => (
              <div
                className={`terminal-line terminal-line--${line.kind}`}
                key={line.text}
              >
                {displayedLines[index] ?? ""}
                {activeLine === index && !isExiting ? (
                  <span className="terminal-cursor" />
                ) : null}
              </div>
            ))}
          </div>

          <div className="terminal-progress-label">
            <span>BOOT SEQUENCE</span>
            <span>{progress}%</span>
          </div>
          <div
            className="terminal-progress-track"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
          >
            <span
              className="terminal-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
