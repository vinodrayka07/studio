import { DashboardShell } from '@/components/layout/dashboard-shell';
import { AnalysisView } from '@/components/dashboard/analysis-view';

export default function AnalysisPage() {
  return (
    <DashboardShell>
      <div className="flex flex-col gap-8">
        <header className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight font-headline">Landing Page Performance Analysis</h1>
          <p className="text-muted-foreground">
            Get AI-powered insights and suggestions to improve your landing page's conversion rates.
          </p>
        </header>
        <AnalysisView />
      </div>
    </DashboardShell>
  );
}
