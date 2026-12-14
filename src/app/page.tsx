import { ThemeToggle } from '@/components/shared/theme-toggle';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex min-h-screen max-w-6xl items-center justify-center p-6">
        <section className="w-full max-w-xl rounded-lg border bg-card p-8 shadow-sm">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-primary">Career and study hub</p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight">PrepHub</h1>
            </div>
            <ThemeToggle />
          </div>
          <p className="mt-4 text-muted-foreground">
            Your workspace for tasks, notes, interviews, applications and more.
          </p>
        </section>
      </div>
    </main>
  );
}
