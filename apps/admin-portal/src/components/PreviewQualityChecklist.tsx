import { useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './ui/card';
import { Button } from './ui/button';

type Item = {
  id: string;
  label: string;
  template: string;
};

const checklist: Item[] = [
  { id: 'cta', label: 'Bulletproof CTA renders correctly', template: 'newsletter.html' },
  { id: 'otp', label: 'OTP template sanitized (no double <br>)', template: 'transactional-reset.html' },
  { id: 'dark', label: 'Dark mode assets swapped', template: 'darkmode-strategies.html' },
  { id: 'rtl', label: 'RTL / localization reviewed', template: 'accessibility-localization.html' }
];

interface Props {
  qaPassed: boolean;
  onMarkQa: (passed: boolean) => void;
  canToggle: boolean;
}

export function PreviewQualityChecklist({ qaPassed, onMarkQa, canToggle }: Props) {
  const linkBase = 'http://localhost:4178';
  const completed = useMemo(() => (qaPassed ? checklist.map((item) => item.id) : []), [qaPassed]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Preview Quality Checklist</CardTitle>
        <CardDescription>Before requesting review, map each item back to the Email Lab template.</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3 text-sm">
          {checklist.map((item) => (
            <li key={item.id} className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-2">
                <input type="checkbox" readOnly checked={completed.includes(item.id)} />
                {item.label}
              </span>
              <a className="text-brand-muted" href={`${linkBase}/${item.template}`} target="_blank" rel="noreferrer">
                View template
              </a>
            </li>
          ))}
        </ul>
        <Button className="mt-4" variant={qaPassed ? 'outline' : 'default'} onClick={() => onMarkQa(!qaPassed)} disabled={!canToggle}>
          {qaPassed ? 'Mark QA Failed' : 'Mark QA Passed'}
        </Button>
      </CardContent>
    </Card>
  );
}
