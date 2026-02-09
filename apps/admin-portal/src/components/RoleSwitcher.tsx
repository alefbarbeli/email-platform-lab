import { Tabs, TabsList, TabsTrigger } from './ui/tabs';
import type { Role } from '../types';

interface Props {
  role: Role;
  onChange: (role: Role) => void;
}

const roles: Role[] = ['viewer', 'editor', 'approver'];

export function RoleSwitcher({ role, onChange }: Props) {
  return (
    <Tabs value={role} onValueChange={(value) => onChange(value as Role)}>
      <TabsList>
        {roles.map((item) => (
          <TabsTrigger key={item} value={item}>
            {item}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
