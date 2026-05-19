import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { leadService } from '@/services/leadService';
import { getErrorMessage } from '@/services/api';
import { StatusBadge } from '@/components/ui/Badge';
import { Spinner } from '@/components/ui/Spinner';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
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
      <div className="flex justify-center py-20">
        <Spinner />
      </div>
    );
  }

  if (error || !lead) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-6">
        <Alert type="error" message={error || 'Lead not found'} />
        <Link to="/" className="mt-4 inline-block text-primary-600 hover:underline">
          ← Back to dashboard
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
      <Link to="/" className="mb-4 inline-block text-sm text-primary-600 hover:underline">
        ← Back to dashboard
      </Link>
      <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
        <div className="mb-4 flex items-start justify-between">
          <h1 className="text-2xl font-bold">{lead.name}</h1>
          <StatusBadge status={lead.status} />
        </div>
        <dl className="grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-sm font-medium text-gray-500">Email</dt>
            <dd className="mt-1">{lead.email}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-gray-500">Source</dt>
            <dd className="mt-1">{lead.source}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-gray-500">Created</dt>
            <dd className="mt-1">{new Date(lead.createdAt).toLocaleString()}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-gray-500">Last Updated</dt>
            <dd className="mt-1">{new Date(lead.updatedAt).toLocaleString()}</dd>
          </div>
          {lead.createdBy ? (
            <div className="sm:col-span-2">
              <dt className="text-sm font-medium text-gray-500">Created By</dt>
              <dd className="mt-1">
                {typeof lead.createdBy === 'object'
                  ? `${lead.createdBy.name} (${lead.createdBy.email})`
                  : '—'}
              </dd>
            </div>
          ) : null}
        </dl>
        <div className="mt-6">
          <Button variant="secondary" onClick={() => window.history.back()}>
            Go Back
          </Button>
        </div>
      </div>
    </main>
  );
}
