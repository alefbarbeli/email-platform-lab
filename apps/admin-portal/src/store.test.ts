import { describe, expect, it } from 'vitest';
import { hasRoleAccess, validate, transitionMap } from './store';
import type { Campaign } from './types';

const baseCampaign: Campaign = {
  id: 'cmp',
  name: 'Test',
  subject: 'Subject',
  owner: 'Tester',
  status: 'Draft',
  previewUrl: '',
  qaPassed: false,
  lastUpdated: new Date().toISOString()
};

describe('role permissions', () => {
  it('prevents editors from touching approver states', () => {
    expect(hasRoleAccess('editor', 'In Review')).toBe(false);
    expect(hasRoleAccess('editor', 'Draft')).toBe(true);
  });

  it('allows approvers to manage review states only', () => {
    expect(hasRoleAccess('approver', 'In Review')).toBe(true);
    expect(hasRoleAccess('approver', 'Draft')).toBe(false);
  });
});

describe('status validation', () => {
  it('requires QA pass before requesting review', () => {
    const error = validate(baseCampaign, 'In Review');
    expect(error).toContain('Preview must pass QA');
  });

  it('requires subject before approval', () => {
    const campaign: Campaign = { ...baseCampaign, status: 'In Review', qaPassed: true, subject: '' };
    const error = validate(campaign, 'Approved');
    expect(error).toContain('Subject line required');
  });

  it('blocks invalid transitions', () => {
    const campaign: Campaign = { ...baseCampaign, status: 'Draft', qaPassed: true };
    const error = validate(campaign, 'Approved');
    expect(error).toContain('Cannot move');
  });
});

describe('transition map', () => {
  it('keeps linear flow', () => {
    expect(transitionMap.Draft).toEqual(['In Review']);
  });
});
