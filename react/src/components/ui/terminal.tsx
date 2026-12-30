import * as React from "react";
import { cn } from "../../lib/utils";

export interface TerminalProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  path?: string;
}

export function Terminal({ children, className, title, path = "~/davidops" }: TerminalProps) {
  return (
    <div className={cn("rounded-lg border border-panel-border bg-panel overflow-hidden shadow", className)}>
      <div className="flex items-center gap-1.5 px-3 py-2 bg-panel-raised border-b border-panel-border" aria-hidden="true">
        <span className="w-2 h-2 rounded-full bg-panel-border flex-shrink-0" />
        <span className="w-2 h-2 rounded-full bg-panel-border flex-shrink-0" />
        <span className="w-2 h-2 rounded-full bg-teal-dim flex-shrink-0" />
        {title && <span className="ml-auto text-xs text-text-muted font-mono">{title}</span>}
        {path && <span className="ml-auto text-xs text-text-muted font-mono">{path}</span>}
      </div>
      <pre className="overflow-x-auto p-3 font-mono text-xs leading-loose text-text sm:p-5 sm:text-sm">
        <code className="block min-w-max">{children}</code>
      </pre>
    </div>
  );
}

export interface TerminalLineProps {
  children: React.ReactNode;
  className?: string;
}

export function TerminalLine({ children, className }: TerminalLineProps) {
  return (
    <span className={cn("block relative pl-[2ch] whitespace-pre", className)}>
      {children}
    </span>
  );
}

export const TerminalPrompt = ({ children }: { children: React.ReactNode }) => (
  <span className="text-teal">{children}</span>
);

export const TerminalCommand = ({ children }: { children: React.ReactNode }) => (
  <span className="text-text">{children}</span>
);

export const TerminalKey = ({ children }: { children: React.ReactNode }) => (
  <span className="text-text-muted">{children}</span>
);

export const TerminalValue = ({ children }: { children: React.ReactNode }) => (
  <span className="text-teal">{children}</span>
);

export const TerminalComment = ({ children }: { children: React.ReactNode }) => (
  <span className="text-text-muted">{children}</span>
);

export const TerminalDot = () => (
  <span className="absolute left-0 text-teal" aria-hidden="true">
    ●
    <span
      className="absolute left-[0.4em] top-1/2 w-1.5 h-1.5 -ml-[3px] -mt-[3px] rounded-full bg-teal animate-dot-pulse"
      aria-hidden="true"
    />
  </span>
);

export const TerminalCursor = () => (
  <span className="inline-block w-[0.55em] h-[1em] align-text-bottom bg-teal animate-cursor-blink" aria-hidden="true" />
);
