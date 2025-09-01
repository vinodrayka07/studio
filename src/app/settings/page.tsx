import { DashboardShell } from '@/components/layout/dashboard-shell';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function SettingsPage() {
  return (
    <DashboardShell>
      <div className="flex flex-col gap-8">
        <header className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight font-headline">Settings</h1>
          <p className="text-muted-foreground">
            Manage your account and application settings.
          </p>
        </header>
        <Card>
          <CardHeader>
            <CardTitle>Under Construction</CardTitle>
            <CardDescription>This page is currently under development. Please check back later.</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Settings for your profile, billing, and integrations will be available here.</p>
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}
