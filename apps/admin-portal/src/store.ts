import { create } from 'zustand';
import { campaigns as seedCampaigns } from './data/campaigns';
import type { AuditEvent, Campaign, CampaignStatus, Role } from './types';

export const transitionMap: Record<CampaignStatus, CampaignStatus[]> = {
  Draft: ['In Review'],
  'In Review': ['Approved', 'Rejected'],
  Approved: [],
  Rejected: []
};

const roleRules: Record<Role, CampaignStatus[]> = {
  viewer: [],
  editor: ['Draft'],
  approver: ['In Review']
};

interface CampaignStore {
  userRole: Role;
  campaigns: Campaign[];
  auditLog: AuditEvent[];
  setRole: (role: Role) => void;
  updateQa: (id: string, passed: boolean) => void;
  transition: (id: string, next: CampaignStatus, note?: string) => { ok: boolean; error?: string };
}

const randomId = () => Math.random().toString(36).slice(2, 9);

function validate(campaign: Campaign, next: CampaignStatus): string | null {
  const allowed = transitionMap[campaign.status] || [];
  if (!allowed.includes(next)) {
    return `Cannot move from ${campaign.status} to ${next}.`;
  }
  if (next === 'In Review' && !campaign.qaPassed) {
    return 'Preview must pass QA before requesting review.';
  }
  if (next === 'Approved' && !campaign.subject?.trim()) {
    return 'Subject line required before approval.';
  }
  return null;
}

function hasRoleAccess(role: Role, fromStatus: CampaignStatus): boolean {
  const allowed = roleRules[role] || [];
  return allowed.includes(fromStatus);
}

export const useCampaignStore = create<CampaignStore>((set, get) => ({
  userRole: 'editor',
  campaigns: seedCampaigns,
  auditLog: [],
  setRole: (role) => set({ userRole: role }),
  updateQa: (id, passed) =>
    set((state) => ({
      campaigns: state.campaigns.map((c) => (c.id === id ? { ...c, qaPassed: passed } : c))
    })),
  transition: (id, next, note) => {
    const state = get();
    const campaign = state.campaigns.find((c) => c.id === id);
    if (!campaign) {
      return { ok: false, error: 'Campaign not found' };
    }
    if (!hasRoleAccess(state.userRole, campaign.status)) {
      return { ok: false, error: 'Role not authorized for this transition' };
    }
    const validationError = validate(campaign, next);
    if (validationError) {
      return { ok: false, error: validationError };
    }

    const updated: Campaign = { ...campaign, status: next, lastUpdated: new Date().toISOString() };

    set((prev) => ({
      campaigns: prev.campaigns.map((c) => (c.id === id ? updated : c)),
      auditLog: [
        {
          id: randomId(),
          campaignId: id,
          action: `${campaign.status} → ${next}`,
          actor: state.userRole,
          at: new Date().toISOString(),
          note
        },
        ...prev.auditLog
      ]
    }));

    return { ok: true };
  }
}));

export { validate, hasRoleAccess };
