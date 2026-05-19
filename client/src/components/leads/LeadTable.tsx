import { Link } from 'react-router-dom';
import { StatusBadge, SourceBadge } from '@/components/ui/Badge';
import { IconPencil, IconTrash, getInitials } from '@/components/ui/icons';
import type { Lead } from '@/types';

interface LeadTableProps {
  leads: Lead[];
  onEdit: (lead: Lead) => void;
  onDelete: (lead: Lead) => void;
}

export function LeadTable({ leads, onEdit, onDelete }: LeadTableProps) {
  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/80 dark:border-slate-800 dark:bg-slate-800/50">
              <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Lead
              </th>
              <th className="hidden px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 md:table-cell">
                Status
              </th>
              <th className="hidden px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 lg:table-cell">
                Source
              </th>
              <th className="hidden px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 sm:table-cell">
                Created
              </th>
              <th className="px-5 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {leads.map((lead) => (
              <tr
                key={lead._id}
                className="group transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
              >
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary-100 to-violet-100 text-sm font-semibold text-primary-700 dark:from-primary-900/40 dark:to-violet-900/40 dark:text-primary-300">
                      {getInitials(lead.name)}
                    </div>
                    <div className="min-w-0">
                      <Link
                        to={`/leads/${lead._id}`}
                        className="truncate font-medium text-slate-900 hover:text-primary-600 dark:text-white dark:hover:text-primary-400"
                      >
                        {lead.name}
                      </Link>
                      <p className="truncate text-sm text-slate-500 dark:text-slate-400">{lead.email}</p>
                      <div className="mt-1.5 flex gap-2 md:hidden">
                        <StatusBadge status={lead.status} />
                        <SourceBadge source={lead.source} />
                      </div>
                    </div>
                  </div>
                </td>
                <td className="hidden px-5 py-4 md:table-cell">
                  <StatusBadge status={lead.status} />
                </td>
                <td className="hidden px-5 py-4 lg:table-cell">
                  <SourceBadge source={lead.source} />
                </td>
                <td className="hidden px-5 py-4 text-sm text-slate-500 sm:table-cell">
                  {new Date(lead.createdAt).toLocaleDateString(undefined, {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </td>
                <td className="px-5 py-4">
                  <div className="flex justify-end gap-1 opacity-80 transition-opacity group-hover:opacity-100">
                    <button
                      type="button"
                      onClick={() => onEdit(lead)}
                      className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-primary-50 hover:text-primary-600 dark:hover:bg-primary-900/30 dark:hover:text-primary-400"
                      aria-label={`Edit ${lead.name}`}
                    >
                      <IconPencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(lead)}
                      className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/30 dark:hover:text-red-400"
                      aria-label={`Delete ${lead.name}`}
                    >
                      <IconTrash className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
