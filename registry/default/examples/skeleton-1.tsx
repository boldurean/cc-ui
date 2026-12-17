'use client';

import { UserRoundPlusIcon, UsersRoundIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { Skeleton } from '@/registry/default/ui/skeleton';

const users = [
  {
    delay: 3000,
    fallback: 'SJ',
    followers: '15k',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&dpr=2&q=80',
    name: 'Sarah Johnson',
    role: 'Design Engineer',
  },
  {
    delay: 4000,
    fallback: 'MA',
    followers: '8k',
    image: 'https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?w=80&h=80&dpr=2&q=80',
    name: 'Mark Bennett Andersson',
    role: 'Product Designer',
  },
  {
    delay: 3400,
    fallback: 'AR',
    followers: '12k',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&dpr=2&q=80',
    name: 'Alex Rivera',
    role: 'UI/UX Designer',
  },
];

function UserCard({ user }: { user: (typeof users)[0] }) {
  return (
    <>
      <Avatar className="[--avatar-size:--spacing(10)]">
        <AvatarImage alt={user.name} src={user.image} />
        <AvatarFallback>{user.fallback}</AvatarFallback>
      </Avatar>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <h2 className="line-clamp-1 font-medium text-sm">{user.name}</h2>
        <div className="flex items-center gap-3 text-muted-foreground text-xs">
          <span className="truncate">{user.role}</span>
          <div className="flex min-w-0 items-center gap-1">
            <UsersRoundIcon className="size-3 shrink-0" />
            <span className="truncate">
              {user.followers}
              <span className="max-sm:hidden"> followers</span>
            </span>
          </div>
        </div>
      </div>
      <Button size="xs">
        <UserRoundPlusIcon />
        Follow
      </Button>
    </>
  );
}

function UserCardSkeleton() {
  return (
    <>
      <Skeleton className="size-10 rounded-full" />
      <div className="flex flex-1 flex-col">
        <Skeleton className="my-0.5 h-4 max-w-54" />
        <div className="flex max-w-54 items-center gap-1">
          <Skeleton className="my-0.5 h-4 w-1/2" />
          <Skeleton className="my-0.5 h-4 w-1/2" />
        </div>
      </div>
      <Skeleton className="h-7 w-19 sm:h-6 sm:w-17" />
    </>
  );
}

export function Skeleton1() {
  const [loaded, setLoaded] = useState<string[]>([]);
  const isLoading = loaded.length < users.length;

  useEffect(() => {
    const timers = users.map(({ delay, name }) =>
      setTimeout(() => setLoaded((names) => [...names, name]), delay)
    );

    return () => timers.forEach((timer) => clearTimeout(timer));
  }, []);

  return (
    <div className="flex w-full max-w-92 flex-col gap-6">
      <output className="sr-only">{isLoading ? 'Loading people' : ''}</output>
      {users.map((user) => (
        <div
          aria-busy={!loaded.includes(user.name)}
          className="flex items-center gap-4"
          key={user.fallback}
        >
          {loaded.includes(user.name) ? <UserCard user={user} /> : <UserCardSkeleton />}
        </div>
      ))}
    </div>
  );
}
