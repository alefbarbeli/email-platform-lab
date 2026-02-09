import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from './ui/table';
import { type Campaign } from '../types';
import { cn } from '../lib/utils';

interface Props {
  campaigns: Campaign[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export function CampaignTable({ campaigns, selectedId, onSelect }: Props) {
  return (
    <Table className="text-white/90">
      <TableHeader>
        <TableRow>
          <TableHead>Campaign</TableHead>
          <TableHead>Owner</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>QA</TableHead>
          <TableHead>Updated</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {campaigns.map((campaign) => (
          <TableRow
            key={campaign.id}
            onClick={() => onSelect(campaign.id)}
            className={cn('cursor-pointer', selectedId === campaign.id && 'bg-white/10')}
          >
            <TableCell className="font-medium">{campaign.name}</TableCell>
            <TableCell>{campaign.owner}</TableCell>
            <TableCell>{campaign.status}</TableCell>
            <TableCell>
              <span className={cn('inline-flex items-center gap-2 text-xs uppercase tracking-wide', campaign.qaPassed ? 'text-emerald-300' : 'text-amber-300')}>
                <span className={cn('h-2 w-2 rounded-full', campaign.qaPassed ? 'bg-emerald-300' : 'bg-amber-300')} />
                {campaign.qaPassed ? 'Passed' : 'Pending'}
              </span>
            </TableCell>
            <TableCell>{new Date(campaign.lastUpdated).toLocaleString()}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
