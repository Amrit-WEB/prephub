'use client';

import { Moon, Sun } from 'lucide-react';

export function ThemeToggle() {
  function toggleTheme() {
    const nextIsDark = !document.documentElement.classList.contains('dark');
    document.documentElement.classList.toggle('dark', nextIsDark);
    localStorage.setItem('prephub-theme', nextIsDark ? 'dark' : 'light');
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex size-10 items-center justify-center rounded-lg border bg-background text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      aria-label="Toggle color theme"
    >
      <Sun
        aria-hidden="true"
        className="hidden dark:block"
        size={20}
        strokeWidth={1.75}
      />
      <Moon
        aria-hidden="true"
        className="block dark:hidden"
        size={20}
        strokeWidth={1.75}
      />
    </button>
  );
}
