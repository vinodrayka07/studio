import { DashboardShell } from '@/components/layout/dashboard-shell';
import { GeneratorView } from '@/components/dashboard/generator-view';

export default function GeneratorPage() {
  return (
    <DashboardShell>
      <div className="flex flex-col gap-8">
        <header className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight font-headline">AI Landing Page Generator</h1>
          <p className="text-muted-foreground">
            Describe your B2B technology company, and our AI will design a professional landing page layout for you.
          </p>
        </header>
        <GeneratorView />
      </div>
    </DashboardShell>
  );
}
