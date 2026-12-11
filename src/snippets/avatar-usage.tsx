import { Avatar, AvatarFallback, AvatarImage } from '@/registry/default/ui/avatar';

type AssigneeProps = { name: string; initials: string; photo?: string };

export const Assignee = ({ name, initials, photo }: AssigneeProps) => (
  <Avatar>
    <AvatarImage src={photo} alt={name} />
    <AvatarFallback>{initials}</AvatarFallback>
  </Avatar>
);
