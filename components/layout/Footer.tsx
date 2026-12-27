"use client";

import { track, analyticsEvents } from "@/lib/analytics";
import { contactEmail, githubUrl, linkedInUrl, site } from "@/content/site";

const linkClass =
  "text-sm text-muted transition-colors hover:text-foreground";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 py-8 sm:flex-row sm:items-baseline sm:justify-between lg:px-10">
        <div className="flex flex-col gap-1">
          <p className="text-sm text-subtle">© 2026 {site.name}</p>
          <a href={`mailto:${contactEmail}`} className={linkClass}>
            {contactEmail}
          </a>
        </div>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          <li>
            <a
              href={linkedInUrl}
              className={linkClass}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track(analyticsEvents.linkedInVisited)}
            >
              LinkedIn
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a
              href={githubUrl}
              className={linkClass}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track(analyticsEvents.githubVisited)}
            >
              GitHub
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
