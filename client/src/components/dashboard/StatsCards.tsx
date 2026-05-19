import type { Lead, PaginationMeta } from '@/types';
import type { LeadStatus } from '@/types';

interface StatsCardsProps {
  leads: Lead[];
  meta: PaginationMeta | null;
}

const statusOrder: LeadStatus[] = ['New', 'Contacted', 'Qualified', 'Lost'];

export function StatsCards({ leads, meta }: StatsCardsProps) {
  const total = meta?.total ?? 0;
  const pageCount = leads.length;

  const pageByStatus = statusOrder.reduce(
    (acc, status) => {
      acc[status] = leads.filter((l) => l.status === status).length;
      return acc;
    },
    {} as Record<LeadStatus, number>
  );

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div className="card card-hover p-5">
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Total leads</p>
        <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          {total}
        </p>
        <p className="mt-1 text-xs text-slate-400">Across all matching filters</p>
      </div>
      <div className="card card-hover p-5">
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">On this page</p>
        <p className="mt-2 text-3xl font-bold tracking-tight text-primary-600 dark:text-primary-400">
          {pageCount}
        </p>
        <p className="mt-1 text-xs text-slate-400">
          Page {meta?.page ?? 1} of {meta?.totalPages ?? 1}
        </p>
      </div>
      <div className="card card-hover p-5 sm:col-span-2">
        <p className="mb-3 text-sm font-medium text-slate-500 dark:text-slate-400">
          Status breakdown (this page)
        </p>
        <div className="flex flex-wrap gap-3">
          {statusOrder.map((status) => (
            <div
              key={status}
              className="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 dark:bg-slate-800/80"
            >
              <span className="text-xs font-medium text-slate-600 dark:text-slate-300">{status}</span>
              <span className="text-sm font-bold text-slate-900 dark:text-white">
                {pageByStatus[status]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
