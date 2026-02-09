export type CampaignStatus = 'Draft' | 'In Review' | 'Approved' | 'Rejected';
export type Role = 'viewer' | 'editor' | 'approver';

export interface Campaign {
  id: string;
  name: string;
  subject: string;
  owner: string;
  status: CampaignStatus;
  previewUrl: string;
  qaPassed: boolean;
  lastUpdated: string;
}

export interface AuditEvent {
  id: string;
  campaignId: string;
  action: string;
  actor: string;
  at: string;
  note?: string;
}
