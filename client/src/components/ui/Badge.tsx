import type { LeadSource, LeadStatus } from '@/types';

const statusStyles: Record<LeadStatus, string> = {
  New: 'bg-sky-50 text-sky-700 ring-1 ring-sky-600/20 dark:bg-sky-950/50 dark:text-sky-300',
  Contacted:
    'bg-amber-50 text-amber-700 ring-1 ring-amber-600/20 dark:bg-amber-950/50 dark:text-amber-300',
  Qualified:
    'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20 dark:bg-emerald-950/50 dark:text-emerald-300',
  Lost: 'bg-rose-50 text-rose-700 ring-1 ring-rose-600/20 dark:bg-rose-950/50 dark:text-rose-300',
};

const sourceStyles: Record<LeadSource, string> = {
  Website: 'bg-violet-50 text-violet-700 dark:bg-violet-950/50 dark:text-violet-300',
  Instagram: 'bg-pink-50 text-pink-700 dark:bg-pink-950/50 dark:text-pink-300',
  Referral: 'bg-teal-50 text-teal-700 dark:bg-teal-950/50 dark:text-teal-300',
};

export function StatusBadge({ status }: { status: LeadStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${statusStyles[status]}`}
    >
      {status}
    </span>
  );
}

export function SourceBadge({ source }: { source: LeadSource }) {
  return (
    <span
      className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ${sourceStyles[source]}`}
    >
      {source}
    </span>
  );
}

export function RoleBadge({ role }: { role: string }) {
  const styles =
    role === 'admin'
      ? 'bg-primary-100 text-primary-800 dark:bg-primary-900/40 dark:text-primary-300'
      : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300';
  return (
    <span className={`rounded-md px-2 py-0.5 text-xs font-semibold capitalize ${styles}`}>
      {role}
    </span>
  );
}
