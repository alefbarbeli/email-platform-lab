import { useEffect, useState } from 'react';
import { useCampaignStore } from './store';
import { CampaignTable } from './components/CampaignTable';
import { CampaignDetail } from './components/CampaignDetail';
import { RoleSwitcher } from './components/RoleSwitcher';
import { AuditLog } from './components/AuditLog';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { Toaster } from './components/ui/toaster';

function App() {
  const { campaigns, userRole, setRole, auditLog } = useCampaignStore();
  const [selectedId, setSelectedId] = useState(campaigns[0]?.id ?? '');
  useEffect(() => {
    if (!campaigns.find((c) => c.id === selectedId) && campaigns.length > 0) {
      setSelectedId(campaigns[0].id);
    }
  }, [campaigns, selectedId]);

  const selectedCampaign = campaigns.find((campaign) => campaign.id === selectedId) ?? campaigns[0];

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-6 py-10 text-white">
      <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-white/60">Growth Admin Portal (Mock)</p>
          <h1 className="text-3xl font-semibold">Campaign Approval Flow</h1>
          <p className="text-white/70">Role-driven guardrails keep the email lab honest before anything goes live.</p>
        </div>
        <RoleSwitcher role={userRole} onChange={setRole} />
      </header>

      <section className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2 overflow-hidden">
          <CardHeader>
            <CardTitle>Campaigns</CardTitle>
            <CardDescription>Pulls mock data but mimics production status handling.</CardDescription>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <CampaignTable campaigns={campaigns} selectedId={selectedCampaign?.id ?? ''} onSelect={setSelectedId} />
          </CardContent>
        </Card>
        {selectedCampaign && <CampaignDetail campaign={selectedCampaign} role={userRole} />}
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Internal tooling notes</CardTitle>
            <CardDescription>Internal UIs favor clarity over marketing polish.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-white/80">
            <p>We expose QA toggles inline, while public UIs would hide these under automation.</p>
            <p>Readable audit logs beat animation; reviewers only need fast context.</p>
            <p>Role switcher simulates feature-flagged access without auth just so the workflow is demoable offline.</p>
          </CardContent>
        </Card>
        <AuditLog events={auditLog} />
      </section>
      <Toaster />
    </main>
  );
}

export default App;
