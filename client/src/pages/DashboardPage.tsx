import { useCallback, useEffect, useState } from 'react';
import { leadService } from '@/services/leadService';
import { getErrorMessage } from '@/services/api';
import { useDebounce } from '@/hooks/useDebounce';
import { LeadFiltersBar } from '@/components/leads/LeadFilters';
import { LeadTable } from '@/components/leads/LeadTable';
import { LeadForm } from '@/components/leads/LeadForm';
import { Pagination } from '@/components/leads/Pagination';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Spinner } from '@/components/ui/Spinner';
import { EmptyState } from '@/components/ui/EmptyState';
import { Alert } from '@/components/ui/Alert';
import type { Lead, LeadFilters, PaginationMeta } from '@/types';

export function DashboardPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [meta, setMeta] = useState<PaginationMeta | null>(null);
  const [filters, setFilters] = useState<LeadFilters>({ sort: 'latest', page: 1 });
  const [searchInput, setSearchInput] = useState('');
  const debouncedSearch = useDebounce(searchInput, 400);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [isExporting, setIsExporting] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingLead, setEditingLead] = useState<Lead | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchLeads = useCallback(async () => {
    setIsLoading(true);
    setError('');
    try {
      const query: LeadFilters = {
        ...filters,
        search: debouncedSearch || undefined,
      };
      const result = await leadService.getLeads(query);
      setLeads(result.data);
      setMeta(result.meta);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  }, [filters, debouncedSearch]);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  useEffect(() => {
    setFilters((prev) => ({ ...prev, page: 1 }));
  }, [debouncedSearch]);

  const handleCreate = () => {
    setEditingLead(null);
    setModalOpen(true);
  };

  const handleEdit = (lead: Lead) => {
    setEditingLead(lead);
    setModalOpen(true);
  };

  const handleDelete = async (lead: Lead) => {
    if (!window.confirm(`Delete lead "${lead.name}"?`)) return;
    try {
      await leadService.deleteLead(lead._id);
      fetchLeads();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  const handleSubmit = async (data: {
    name: string;
    email: string;
    status: Lead['status'];
    source: Lead['source'];
  }) => {
    setIsSubmitting(true);
    try {
      if (editingLead) {
        await leadService.updateLead(editingLead._id, data);
      } else {
        await leadService.createLead(data);
      }
      setModalOpen(false);
      fetchLeads();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleExport = async () => {
    setIsExporting(true);
    try {
      const blob = await leadService.exportCsv({
        ...filters,
        search: debouncedSearch || undefined,
      });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'leads-export.csv';
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Leads Dashboard</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Manage and track your sales leads</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={handleExport} isLoading={isExporting}>
            Export CSV
          </Button>
          <Button onClick={handleCreate}>+ Add Lead</Button>
        </div>
      </div>

      <div className="mb-6 rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
        <LeadFiltersBar
          filters={filters}
          onChange={setFilters}
          searchInput={searchInput}
          onSearchChange={setSearchInput}
        />
      </div>

      <Alert type="error" message={error} />

      {isLoading ? (
        <div className="flex justify-center py-20">
          <Spinner />
        </div>
      ) : leads.length === 0 ? (
        <EmptyState
          title="No leads found"
          description="Try adjusting your filters or create a new lead."
          action={<Button onClick={handleCreate}>Create Lead</Button>}
        />
      ) : (
        <>
          <LeadTable leads={leads} onEdit={handleEdit} onDelete={handleDelete} />
          {meta ? (
            <div className="mt-4">
              <Pagination meta={meta} onPageChange={(page) => setFilters((f) => ({ ...f, page }))} />
            </div>
          ) : null}
        </>
      )}

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingLead ? 'Edit Lead' : 'Create Lead'}
      >
        <LeadForm
          initial={editingLead ?? undefined}
          onSubmit={handleSubmit}
          onCancel={() => setModalOpen(false)}
          isLoading={isSubmitting}
        />
      </Modal>
    </main>
  );
}
