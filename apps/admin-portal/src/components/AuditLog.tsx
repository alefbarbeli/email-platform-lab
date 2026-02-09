import { Card, CardHeader, CardTitle, CardContent } from './ui/card';
import type { AuditEvent } from '../types';

interface Props {
  events: AuditEvent[];
}

export function AuditLog({ events }: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Audit Log</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 text-sm text-white/80">
        {events.length === 0 && <p>No activity yet. Transitions will show up here.</p>}
        {events.map((event) => (
          <article key={event.id} className="rounded-xl border border-white/10 bg-white/5 p-3">
            <p className="font-semibold">{event.action}</p>
            <p className="text-xs text-white/60">{new Date(event.at).toLocaleString()} • {event.actor}</p>
            {event.note && <p className="mt-2 text-white/80">“{event.note}”</p>}
          </article>
        ))}
      </CardContent>
    </Card>
  );
}
