import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import type { Campaign, CampaignStatus, Role } from '../types';
import { PreviewQualityChecklist } from './PreviewQualityChecklist';
import { transitionMap, useCampaignStore } from '../store';
import { hasRoleAccess } from '../store';
import { toast } from 'sonner';

interface Props {
  campaign: Campaign;
  role: Role;
}

export function CampaignDetail({ campaign, role }: Props) {
  const { transition, updateQa } = useCampaignStore();
  const [openStatus, setOpenStatus] = useState<CampaignStatus | null>(null);
  const [note, setNote] = useState('');
  const canMutate = hasRoleAccess(role, campaign.status);
  const nextStatuses = transitionMap[campaign.status] || [];

  const handleSubmit = (next: CampaignStatus) => {
    if ((next === 'Approved' || next === 'Rejected') && !note.trim()) {
      toast.error('Add a reviewer comment before approving or rejecting.');
      return;
    }
    const result = transition(campaign.id, next, note);
    if (!result.ok) {
      toast.error(result.error);
      return;
    }
    toast.success(`Moved to ${next}`);
    setOpenStatus(null);
    setNote('');
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>{campaign.name}</CardTitle>
          <CardDescription>Subject: {campaign.subject || 'Missing'}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3 text-sm text-white/80">
            <span>Status:</span>
            <span className="rounded-full border border-white/20 px-3 py-1">{campaign.status}</span>
            <span>QA: {campaign.qaPassed ? 'Passed' : 'Pending'}</span>
          </div>
          <a className="inline-flex items-center gap-2 text-brand-muted" href={campaign.previewUrl} target="_blank" rel="noreferrer">
            Open email preview ↗
          </a>
        </CardContent>
        <CardFooter>
          {canMutate && nextStatuses.length > 0 ? (
            nextStatuses.map((status) => (
              <Dialog key={status} open={openStatus === status} onOpenChange={(isOpen) => setOpenStatus(isOpen ? status : null)}>
                <DialogTrigger asChild>
                  <Button>{status}</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Move to {status}</DialogTitle>
                    <DialogDescription>Provide reviewer notes for the audit trail.</DialogDescription>
                  </DialogHeader>
                  <textarea
                    value={note}
                    onChange={(event) => setNote(event.target.value)}
                    className="mt-4 w-full rounded-xl border border-white/10 bg-black/20 p-3 text-white"
                    rows={4}
                    placeholder="Context for this decision..."
                  />
                  <div className="mt-6 flex justify-end gap-3">
                    <Button
                      variant="ghost"
                      onClick={() => {
                        setOpenStatus(null);
                        setNote('');
                      }}
                    >
                      Cancel
                    </Button>
                    <Button onClick={() => handleSubmit(status)}>Confirm</Button>
                  </div>
                </DialogContent>
              </Dialog>
            ))
          ) : (
            <p className="text-sm text-white/60">Role lacks permission to transition this status.</p>
          )}
        </CardFooter>
      </Card>
      <PreviewQualityChecklist qaPassed={campaign.qaPassed} onMarkQa={(passed) => updateQa(campaign.id, passed)} canToggle={role !== 'viewer'} />
    </div>
  );
}
