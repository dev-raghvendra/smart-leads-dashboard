import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { leadService } from '@/services/leadService';
import { getErrorMessage } from '@/services/api';
import { SourceBadge } from '@/components/ui/Badge';
import { Spinner } from '@/components/ui/Spinner';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { IconChevronLeft, getInitials } from '@/components/ui/icons';
import type { Lead } from '@/types';

export function LeadDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [lead, setLead] = useState<Lead | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;
    const load = async () => {
      setIsLoading(true);
      try {
        const data = await leadService.getLead(id);
        setLead(data);
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, [id]);

  if (isLoading) {
    return (
      <main className="page-bg flex justify-center py-24">
        <Spinner className="h-10 w-10" />
      </main>
    );
  }

  if (error || !lead) {
    return (
      <main className="page-bg mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <Alert type="error" message={error || 'Lead not found'} />
        <Link
          to="/"
          className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400"
        >
          <IconChevronLeft className="h-4 w-4" />
          Back to dashboard
        </Link>
      </main>
    );
  }

  const fields = [
    { label: 'Email', value: lead.email },
    { label: 'Source', value: <SourceBadge source={lead.source} /> },
    {
      label: 'Created',
      value: new Date(lead.createdAt).toLocaleString(undefined, {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    },
    {
      label: 'Last updated',
      value: new Date(lead.updatedAt).toLocaleString(undefined, {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    },
    ...(lead.createdBy && typeof lead.createdBy === 'object'
      ? [
          {
            label: 'Created by',
            value: `${lead.createdBy.name} (${lead.createdBy.email})`,
          },
        ]
      : []),
  ];

  return (
    <main className="page-bg">
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-slate-500 transition-colors hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400"
        >
          <IconChevronLeft className="h-4 w-4" />
          Back to dashboard
        </Link>

        <div className="card overflow-hidden animate-slide-up">
          <div className="bg-gradient-to-r from-primary-600 to-violet-600 px-6 py-8 text-white">
            <div className="flex items-start gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/20 text-xl font-bold backdrop-blur-sm">
                {getInitials(lead.name)}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="text-2xl font-bold tracking-tight">{lead.name}</h1>
                  <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-semibold backdrop-blur-sm">
                    {lead.status}
                  </span>
                </div>
                <p className="mt-1 text-primary-100">{lead.email}</p>
              </div>
            </div>
          </div>
          <dl className="grid gap-6 p-6 sm:grid-cols-2">
            {fields.map((field) => (
              <div key={field.label}>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {field.label}
                </dt>
                <dd className="mt-2 text-sm font-medium text-slate-900 dark:text-slate-100">
                  {field.value}
                </dd>
              </div>
            ))}
          </dl>
          <div className="border-t border-slate-100 px-6 py-4 dark:border-slate-800">
            <Button variant="secondary" onClick={() => window.history.back()}>
              Go back
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
