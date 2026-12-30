import SiteFooter from "../components/SiteFooter.jsx";
import SiteNav from "../components/SiteNav.jsx";
import { Button } from "../components/ui/button";
import { Terminal, TerminalCommand, TerminalCursor, TerminalKey, TerminalLine, TerminalPrompt, TerminalValue } from "../components/ui/terminal";

export default function NotFoundMarkup() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteNav page="not-found" />
      <main
        id="main"
        className="mx-auto grid w-full max-w-[var(--content-max)] flex-1 content-center items-center gap-10 px-[var(--space-page-x)] pb-16 pt-[calc(var(--nav-height)+3rem)] lg:grid-cols-2 lg:gap-14"
      >
        <div className="space-y-6">
          <p className="section-label">error 404</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl">
            Page not<br />found
          </h1>
          <p className="max-w-prose text-base text-text-muted">
            That path doesn't exist on this site. It may have moved, or the link that brought you here may be out of date.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <a href="/">Back to the homepage</a>
            </Button>
            <Button variant="outline" asChild>
              <a href="/blog/">Read the blog</a>
            </Button>
          </div>
        </div>
        <Terminal>
          <TerminalLine>
            <TerminalPrompt>$ </TerminalPrompt>
            <TerminalCommand>terraform state show page</TerminalCommand>
          </TerminalLine>
          <TerminalLine>
            <TerminalKey>error</TerminalKey> = <TerminalValue>"no resource found at that address"</TerminalValue>
          </TerminalLine>
          <TerminalLine>
            <TerminalPrompt>$ </TerminalPrompt>
            <TerminalCursor />
          </TerminalLine>
        </Terminal>
      </main>
      <SiteFooter />
    </div>
  );
}
